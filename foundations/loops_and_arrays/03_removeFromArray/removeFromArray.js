const removeFromArray = function(arr, ...toRemove) {
    let modified = [...arr];

    for (const i of toRemove) {
        modified = modified.filter(e => i !== e)
    }

    return modified;
};

// Do not edit below this line
module.exports = removeFromArray;
