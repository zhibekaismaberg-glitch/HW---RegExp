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
/* const tabBlocks = document.querySelectorAll('.tab_content_block');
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
})  */

// Сделать слайдер автоматическим, чтобы срабатывала каждые 5 секунд или на ваше усмотрение

/* let currentIndex = 0;

const autoSlider = () => {
  currentIndex++;

  if (currentIndex >= tabs.length) {
    currentIndex = 0;
  }

  toggleBlock(currentIndex);
};

setInterval(autoSlider, 3000); 
 */





/* const usdInput = document.querySelector('#usd');
const somInput = document.querySelector('#som');
const error = document.querySelector('#error');
 */
/* somInput.oninput = () => {
  const request = new XMLHttpRequest();
  request.open('GET', '../data/converter.json')
  request.setRequestHeader('Content-Type', 'application/json');
  request.send();
  request.onload = () => {
    const data = JSON.parse(request.response);
    const usdValue = data.usd;
    usdInput.value = (somInput.value / usdValue).toFixed(2)
  }
}
usdInput.oninput = () => {
  const request = new XMLHttpRequest();
  request.open('GET', '../data/converter.json')
  request.setRequestHeader('Content-Type', 'application/json');
  request.send();
  request.onload = () => {
    const data = JSON.parse(request.response);
    const somValue = data.usd;
    somInput.value = (usdInput.value * somValue).toFixed(2)
  }
} */

/* const converter = (element, otherElement) => {
  element.oninput = () => {
    const request = new XMLHttpRequest()
    request.open('GET', '../data/converter.json');
    request.setRequestHeader('Content-Type', 'application/json')
    request.send()
    request.onload = () => {
      if (request.status >= 200 && request.status < 300){
        const data = JSON.parse(request.response)
        const usdValue = data.usd
        if (element.value == ''){
        otherElement.value = '';
        return;
        } if (element.id === 'som'){
        otherElement.value = (element.value / usdValue).toFixed(2)
        }else if (element.id === 'usd'){
        otherElement.value = (element.value * usdValue).toFixed(2)
        }
      }
      else{
        error.style.color = 'red';
        error.style.fontSize = '24px';
        error.innerHTML = 'Прозошла ошибка на сервере'
      }
    }
  }
}  

converter(somInput, usdInput);
converter(usdInput, somInput); */


// 5 урок -> домашнее задание

/* const usdInput = document.querySelector('#usd');
const somInput = document.querySelector('#som');
const error = document.querySelector('#error');
const eurInput = document.querySelector('#eur');


const converter = (element) => {
  element.oninput = () => {
    const request = new XMLHttpRequest();
    request.open('GET', '../data/converter.json');
    request.setRequestHeader('Content-Type', 'application/json');
    request.send();

    request.onload = () => {
      if (request.status >= 200 && request.status < 300) {
        const data = JSON.parse(request.response);
        const usdValue = data.usd;
        const eurValue = data.eur;

        if (element.value === '') {
          somInput.value = '';
          usdInput.value = '';
          eurInput.value = '';
          return;
        }

        if (element.id === 'som') {
          usdInput.value = (element.value / usdValue).toFixed(2);
          eurInput.value = (element.value / eurValue).toFixed(2);
        } else if (element.id === 'usd') {
          somInput.value = (element.value * usdValue).toFixed(2);
          eurInput.value = ((element.value * usdValue) / eurValue).toFixed(2);
        } else if (element.id === 'eur') {
          somInput.value = (element.value * eurValue).toFixed(2);
          usdInput.value = ((element.value * eurValue) / usdValue).toFixed(2);
        }
      } else {
        error.style.color = 'red';
        error.style.fontSize = '24px';
        error.innerHTML = 'Произошла ошибка на сервере';
      }
    };
  };
};

converter(somInput);
converter(usdInput);
converter(eurInput);
 */

/* const btnNext = document.querySelector('#btn-next');
const card = document.querySelector('.card')

let numberCard = 198;

btnNext.addEventListener('click', () => {
  numberCard++;
  fetch(`https://jsonplaceholder.typicode.com/todos/${numberCard}`)
  .then(response => {
    if(!response.ok){
      card.innerHTML = `
      <p>Произошла непредвиденная ошибка</p>
      `;
      return;
    };
    return response.json()
  })
  .then(({id, title, completed}) => {
    const color = completed ? 'green' : 'red';
    card.style.borderColor = color 
    card.innerHTML = `
    <p>ID: ${id}</p>
    <p>${title}</p>
    <p style="color:${color}">${completed ? 'Выполнен' : 'В процессе'}
    `
  })
}) */

// 1.

const btnPrev = document.querySelector('#btn-prev');
const btnNext = document.querySelector('#btn-next');
const card = document.querySelector('.card');

let numberCard = 1;

const getTodo = (id) => {
  fetch(`https://jsonplaceholder.typicode.com/todos/${id}`)
    .then((response) => {
      if (!response.ok) {
        throw new Error('Ошибка запроса');
      }
      return response.json();
    })
    .then((data) => {
      const color = data.completed ? 'green' : 'red';

      card.style.borderColor = color;
      card.innerHTML = `
        <p>ID: ${data.id}</p>
        <p>${data.title}</p>
        <p style="color: ${color}">
          ${data.completed ? 'Выполнен' : 'В процессе'}
        </p>
      `;
    })
    .catch(() => {
      card.innerHTML = `<p>Произошла ошибка</p>`;
    });
};

btnNext.addEventListener('click', () => {
  numberCard++;

  if (numberCard > 200) {
    numberCard = 1;
  }

  getTodo(numberCard);
});

btnPrev.addEventListener('click', () => {
  numberCard--;

  if (numberCard < 1) {
    numberCard = 200;
  }

  getTodo(numberCard);
});
getTodo(numberCard);  


// 2. 

fetch('https://jsonplaceholder.typicode.com/albums')
  .then((response) => {
    return response.json();
  })
  .then((data) => {
    data.forEach(({ id, title }) => {
      console.log(`ID: ${id}, Title: ${title}`);
    });
  })
  .catch(() => {
    console.log('Ошибка');
  });
