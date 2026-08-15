import React from 'react'

function paginationArray(total, current) {
    const pages = [];
    if (total <= 5) {
        for (let i = 1; i <= total; i++) {
            pages.push(i)
        }
        return pages
    }
    pages.push(1)
    if (current - 1 > 1 && current - 1 != 2) {
        pages.push("...")
    }

    if (current - 1 > 1) {
        pages.push(current - 1)
    }

    if (current != 1 && current != total) {
        pages.push(current);
    }
    if (current + 1 < total) {
        pages.push(current + 1)
    }
    if (current + 1 < total && current + 1 != total - 1) {
        pages.push("...")
    }
    //fix 
    pages.push(total)

    return pages
}

export default paginationArray
