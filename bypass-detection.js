console.log('Overriding window.close and navigator.webdriver...', window.location.href)

/*
window.close = () => {
    console.warn('window.close() was blocked.')
}
*/

Object.defineProperty(navigator, 'webdriver', {
    get: function() {
        console.warn('navigator.webdriver was accessed.')
        return false
    }
})

Object.defineProperty(navigator, 'plugins', {
    get: function() {
        console.warn('navigator.plugins was accessed.')
        return [{},{},{},{},{}]
    } 
})

function blockWindowClose(obj) {
    try {
        Object.defineProperty(obj, 'close', {
            configurable: true,
            enumerable: true,
            writable: true,
            value: function () {
                console.warn('Blocked attempted to close window.')
            }
        })
    } catch (e) {
        console.warn('Could not override close on:', obj, e)
    }
}

blockWindowClose(window);
blockWindowClose(self);
try {
    if (window.top) blockWindowClose(window.top)
} catch (e) {
    console.warn('Cannot access window.top:', e)
}
