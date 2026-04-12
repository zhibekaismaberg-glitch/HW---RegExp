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






// Урок 3 слайды 

/* const tabBlocks = document.querySelectorAll('.tab_content_block');
const tabs = document.querySelectorAll('.tab_content_item');
const tabsParent = document.querySelector('.tab_content_items');

const hideBlocks = () => {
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
        hideBlocks()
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
  tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => {
    currentIndex = index; 
    toggleBlock(currentIndex);
  });
});
}

toggleBlock()

tabsParent.addEventListener('click', (event) => {
  const clickedTab = event.target.closest('.tab_content_item')
  if (!clickedTab) return

  const index = [...tabs].indexOf(clickedTab);
  toggleBlock(index)
}) 

// Сделать слайдер автоматическим, чтобы срабатывала каждые 5 секунд или на ваше усмотрение

let currentIndex = 0;

const autoSlider = () => {
  currentIndex++;

  if (currentIndex >= tabs.length) {
    currentIndex = 0;
  }

  toggleBlock(currentIndex);
};

setInterval(autoSlider, 3000); 






/* const usdInput = document.querySelector('#usd')
const somInput = document.querySelector('#som')

somInput.oninput = () => {
  const request = new XMLHttpRequest();
  request.open('GET', '../data/converter.json')
  request.setRequestHeader('Content-Type', 'application/json');
  request.send();
  request.onload = () => {
    const data = JSON.parse(request.response);
    const usdValue = data.usd;
    somInput.value = (usdInput.value / usdValue).toFixed(2)
  }
}

const converter = (element, otherElement) => {
  element.oninput = () => {
    const request = new XMLHttpRequest();
    request.open('GET', '../data/converter.json');
    request.setRequestHeader('Content-Type', 'application/json');
    request.send();

    request.onload = () => {
      const data = JSON.parse(request.response);
      const usdValue
    }
  }
} */