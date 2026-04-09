/* const phoneInput = document.querySelector('#phone_input');
const phoneBtn = document.querySelector('#phone_button');
const phoneResult = document.querySelector('#phone_result');

const regex = /^\+996 \d{3} \d{2}-\d{2}-\d{2}$/; */

/* phoneBtn.addEventListener('click', () => { // 1 вариант, проверка при нажатии на кнопку
    if(regex.test(phoneInput.value)){
        phoneResult.style.color = 'green';
        phoneResult.innerHTML = 'Phone is valid'
    }else{
        phoneResult.style.color = 'red';
        phoneResult.innerHTML = 'Phone is not valid'
    }
}); */

/* phoneInput.addEventListener('input', () => {  // 2 вариант, проверка при каждом вводе символа
  if (regex.test(phoneInput.value)) {
    phoneResult.textContent = '✓';
    phoneResult.style.color = 'green';
  } else {
    phoneResult.textContent = '✗';
    phoneResult.style.color = 'red';
  }
}); */

/* const tabBlocks = document.querySelectorAll('.tab_content_block');
const tabs = document.querySelectorAll('.tab_content_item');
const tabsParent = document.querySelector('.tab_content_items'); */

/* const hideBlocks = () => {
  tabBlocks.forEach((block) => {
    block.style.display = 'none'
  })
  tabs.forEach(tab => {
    tab.classList.remove('tab_content_item_active');
  })
}

const showBlock = (index = 0) => {
  tabBlocks[index].style.display = 'block'
  tabs[index].classList.add('tab_content_item_active')
}

hideBlocks();
showBlock();

tabsParent.addEventListener('click', (event) => {
  if (event.target.tagName.toLowerCase() == 'button'){
    tabs.forEach((item, index) => {
      if (event.target == item){
        showBlock(index)
      }
    })
  }
}) */

// с делегированием 
const tabBlocks = document.querySelectorAll('.tab_content_block');
const tabs = document.querySelectorAll('.tab_content_item');
const tabsParent = document.querySelector('.tab_content_items');

const toggleBlock = (index = 0) => {
  tabBlocks.forEach((block, i) => block.classList.toggle('active', i == index ));
  tabs.forEach((tab, i) => tab.classList.toggle('active', i == index ))
}

toggleBlock()

tabsParent.addEventListener('click', (event) => {
  const clickedTab = event.target.closest('.tab_content_item')
  if (!clickedTab) return

  const index = [...tabs].indexOf(clickedTab);
  toggleBlock(index)
}) 

// home works

let currentIndex = 0;

const autoSlider = () => {
  currentIndex++;

  if (currentIndex >= tabs.length) {
    currentIndex = 0;
  }

  toggleBlock(currentIndex);
};

setInterval(autoSlider, 3000);