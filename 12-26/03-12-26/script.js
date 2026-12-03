function convertListItem(markdown) {
    markdown = markdown.trim();
    const regEx = /[1-9]. /g;
    if(regEx.test(markdown)){
        markdown = markdown.replace(regEx, '');
        markdown = markdown.trim();
        return `<li>${markdown}</li>`
    }
    else {
        return 'Invalid format';
    }
}