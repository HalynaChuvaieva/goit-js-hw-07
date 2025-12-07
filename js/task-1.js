const listItems = document.querySelectorAll('.item');
let count = 0;
listItems.forEach(item => {
    count+=1;
    console.log(`Category: ${item.querySelector('h2').textContent}`);
    console.log(`Elements: ${item.querySelectorAll('li').length}`);
});
console.log(`Number of categories: ${count}`);
