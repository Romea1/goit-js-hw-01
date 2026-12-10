const getElementWidth = (content, padding, border) => {
    const totalPadding = padding * 2;
    const totalBorder = border * 2;
    const elementWidth = content + totalPadding + totalBorder;
    const totalWidth = content + padding * 2 + border * 2;

    return elementWidth;
};
console.log(getElementWidth(50, 8, 4)); // 74
console.log(getElementWidth(60, 12, 8.5)); // 101
console.log(getElementWidth(200, 0, 0)); // 200
