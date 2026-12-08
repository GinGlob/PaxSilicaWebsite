/*const overviewcard = document.getElementById('overview-card');

const overview = document.getElementById('overview-text');


function contentCollapsed(isCollapsed) {
    if (!overviewcard) return;
    overviewcard.classList.toggle('collapsed', isCollapsed);
    overview?.classList.toggle('expanded', isCollapsed)
}

if (overviewcard) {
    overviewcard.addEventListener('click', () => {
        overview.classList.toggle('is.open');
    });

    document.addEventListener('click', (event) => {
        const isOpen = !overviewcard.classList.contains('collapsed');
        const clickedOverviewCard = overviewcard.contains(event.target);

        if (isOpen && !clickedOverviewCard) {
            contentCollapsed(true);
        }
    });
}*/



/*const cards = document.querySelectorAll('.card');

cards.forEach(card => {
    card.addEventListener('click', (event) => {
        event.stopPropagation();

        const isAlreadyOpen = card.classList.contains('is-open');

        cards.forEach(c => c.classList.remove('is-open'));

        if (!isAlreadyOpen) {
            card.classList.add('is-open');
        }
    });
});

document.addEventListener('click', () => {
    cards.forEach(card => card.classList.remove('is-open'));
});*/
   

/*
const card = {
    overview: {avatar: 'images/overview/2.png', title: 'Overview and Introduction'},
    socioback: {avatar: "images/socioback/1.png", title: 'Socio-Historical Background'},
    media: {avatar: 'images/media/1.png', title: 'Media Analysis'},
    criteval: {avatar: 'images/criteval/1.png', title: 'Critical Evaluation'},
    reflection: {avatar: 'images/', title: 'Advocacy and Reflection'}
};


const texts = window.CONTENTS || new Array();
function renderTopics() {
    if (!$('#paxContent')) return;

}



import { cardContents } from './data.js';

const modal = document.getElementById('cardModal');
const cards = document.querySelectorAll('.card');


const listView = document.getElementById('subtopicListView');
const detailView = document.getElementById('subtopicDetailView');


const modalTitle = document.getElementById('modalTitle');
const subtopicButtons = document.getElementById('subtopicButtons');


const detailTitle = document.getElementById('detailTitle');
const detailContent = document.getElementById('detailContent');
const backBtn = document.getElementById('backBtn');
const closeBtn = document.getElementById('closeBtn');

function showListView() {
  detailView.classList.add('hidden');
  listView.classList.remove('hidden');
}

function showDetailView(subtopic) {
  detailTitle.textContent = subtopic.name;
  detailContent.textContent = subtopic.content;
  listView.classList.add('hidden');
  detailView.classList.remove('hidden');
}


cards.forEach(card => {
  card.addEventListener('click', () => {
    const data = cardContents[card.dataset.id];
    if (!data) return;


    modalTitle.textContent = data.title;
    subtopicButtons.innerHTML = ''; 
    showListView();

    data.subtopics.forEach(subtopic => {
      const btn = document.createElement('button');
      btn.className = 'subtopic-item';
      btn.textContent = subtopic.name;
      
      btn.addEventListener('click', () => showDetailView(subtopic));
      
      subtopicButtons.appendChild(btn);
    });

    modal.showModal();
  });
});


backBtn.addEventListener('click', showListView);


closeBtn.addEventListener('click', () => modal.close());
modal.addEventListener('click', (e) => {
  if (e.target === modal) modal.close();
});*/




/*
import { cardContents } from './data.js';

const card = {
  overview: { avatar: 'images/overview/2.png', title: 'Overview and Introduction' },
  socioback: { avatar: 'images/socioback/1.png', title: 'Socio-Historical Background' },
  media: { avatar: 'images/media/1.png', title: 'Media Analysis' },
  criteval: { avatar: 'images/criteval/1.png', title: 'Critical Evaluation' },
  reflection: { avatar: 'images/', title: 'Advocacy and Reflection' }
};

const cardContainer = document.getElementById('cardContainer');
const modal = document.getElementById('cardModal');

// Layer 1 & Layer 2 Elements
const listView = document.getElementById('subtopicListView');
const detailView = document.getElementById('subtopicDetailView');
const modalTitle = document.getElementById('modalTitle');
const subtopicButtons = document.getElementById('subtopicButtons');
const detailTitle = document.getElementById('detailTitle');
const detailContent = document.getElementById('detailContent');
const backBtn = document.getElementById('backBtn');
const closeBtn = document.getElementById('closeBtn');

function showListView() {
  detailView.classList.add('hidden');
  listView.classList.remove('hidden');
}

function showDetailView(subtopic) {
  detailTitle.textContent = subtopic.name;
  detailContent.textContent = subtopic.content;
  listView.classList.add('hidden');
  detailView.classList.remove('hidden');
}

function openCardModal(key, cardInfo) {
  const contentData = cardContents[key];
  if (!contentData) return;

  // Use the title directly from your `card` object
  modalTitle.textContent = cardInfo.title;
  subtopicButtons.innerHTML = '';
  showListView();

  contentData.subtopics.forEach(subtopic => {
    const btn = document.createElement('button');
    btn.className = 'subtopic-item';
    btn.textContent = subtopic.name;
    btn.addEventListener('click', () => showDetailView(subtopic));
    subtopicButtons.appendChild(btn);
  });

  modal.showModal();
}

// Render all 5 cards into index.html
Object.entries(card).forEach(([key, info]) => {
  const cardEl = document.createElement('div');
  cardEl.className = 'card';

  cardEl.innerHTML = `
    <img src="${info.avatar}" alt="${info.title}" class="card-avatar" onerror="this.style.display='none'">
    <h3>${info.title}</h3>
    <p>Tap to explore topics</p>
  `;

  cardEl.addEventListener('click', () => openCardModal(key, info));
  cardContainer.appendChild(cardEl);
});

// Navigation & Close Controls
backBtn.addEventListener('click', showListView);
closeBtn.addEventListener('click', () => modal.close());
modal.addEventListener('click', (e) => {
  if (e.target === modal) modal.close();
});

*/

/*
function showListView() {
  detailView.classList.add('hidden');
  listView.classList.remove('hidden');
}

function showDetailView(subtopic) {
  detailTitle.textContent = subtopic.name;
  detailContent.textContent = subtopic.content;
  listView.classList.add('hidden');
  detailView.classList.remove('hidden');
}

cards.forEach(card => {
    card.addEventListener('click', () => {
        const key = card.dataset.id;
        const contentData = cardContents[key];

        console.log("Clicked key:", key, "Data:", contentData);

        if (!contentData) {
        console.error(`No data found for card key: "${key}"`);
        return;
        }

        const subtopicsList = Array.isArray(contentData)
        ? contentData
        : contentData.subtopics;

        modalTitle.textContent = contentData.title || card.querySelector('h3').textContent;
        subtopicButtons.innerHTML = '';
        showListView();

        if (Array.isArray(subtopicsList)) {
        subtopicsList.forEach(subtopic => {
            const btn = document.createElement('button');
            btn.className = 'subtopic-item';
            btn.textContent = subtopic.name || subtopic.title; 
            btn.addEventListener('click', () => showDetailView(subtopic));
            subtopicButtons.appendChild(btn);
        });
        }

        modal.showModal();
    });
});


backBtn.addEventListener('click', showListView);
closeBtn.addEventListener('click', () => modal.close());
modal.addEventListener('click', (e) => {
  if (e.target === modal) modal.close();
});*/




import { cardContents } from './data.js';

const cards = document.querySelectorAll('.card');
const modal = document.getElementById('cardModal');
const listView = document.getElementById('subtopicListView');
const detailView = document.getElementById('subtopicDetailView');
const modalTitle = document.getElementById('modalTitle');
const subtopicButtons = document.getElementById('subtopicButtons');
const detailTitle = document.getElementById('detailTitle');
const detailContent = document.getElementById('detailContent');
const backBtn = document.getElementById('backBtn');
const closeBtn = document.getElementById('closeBtn');


let activeCard = null;
let currentAnimation = null;

function showListView() {
  detailView.classList.add('hidden');
  listView.classList.remove('hidden');
}

function showDetailView(subtopic) {
  detailTitle.textContent = subtopic.name;
  detailContent.textContent = subtopic.content;
  listView.classList.add('hidden');
  detailView.classList.remove('hidden');
}

function closeModalWithAnimation() {
  if (!activeCard || !modal.open) {
    modal.close();
    return;
  }

  if (currentAnimation) currentAnimation.cancel();

  const firstRect = activeCard.getBoundingClientRect();
  const lastRect = modal.getBoundingClientRect();

  const deltaX = firstRect.left - lastRect.left;
  const deltaY = firstRect.top - lastRect.top;
  const scaleX = firstRect.width / lastRect.width;
  const scaleY = firstRect.height / lastRect.height;

  currentAnimation = modal.animate(
    [
      {
        transformOrigin: 'top left',
        transform: 'translate(0, 0) scale(1, 1)',
        opacity: 1,
        borderRadius: '24px'
      },
      {
        transformOrigin: 'top left',
        transform: `translate(${deltaX}px, ${deltaY}px) scale(${scaleX}, ${scaleY})`,
        opacity: 0,
        borderRadius: '18px'
      }
    ],
    {
      duration: 200,
      easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
      fill: 'forwards'
    }
  );

  currentAnimation.onfinish = () => {
    modal.close();
    if (activeCard) {
      activeCard.style.opacity = '1';
      activeCard = null;
    }
    currentAnimation.cancel(); // Clean up inline animation styles
  };
}

cards.forEach(card => {
  card.addEventListener('click', () => {
    const key = card.dataset.id;
    const contentData = cardContents[key];

    if (!contentData) {
      console.error(`No data found for card key: "${key}"`);
      return;
    }

    const firstRect = card.getBoundingClientRect();

    const subtopicsList = Array.isArray(contentData)
      ? contentData
      : contentData.subtopics;

    modalTitle.textContent = contentData.title || card.querySelector('h3').textContent;
    subtopicButtons.innerHTML = '';
    showListView();

    if (Array.isArray(subtopicsList)) {
      subtopicsList.forEach(subtopic => {
        const btn = document.createElement('button');
        btn.className = 'subtopic-item';
        btn.textContent = subtopic.name || subtopic.title;
        btn.addEventListener('click', () => showDetailView(subtopic));
        subtopicButtons.appendChild(btn);
      });
    }

    modal.showModal();
    const lastRect = modal.getBoundingClientRect();

    const deltaX = firstRect.left - lastRect.left;
    const deltaY = firstRect.top - lastRect.top;
    const scaleX = firstRect.width / lastRect.width;
    const scaleY = firstRect.height / lastRect.height;

    activeCard = card;
    card.style.opacity = '0';

    currentAnimation = modal.animate(
      [
        {
          transformOrigin: 'top left',
          transform: `translate(${deltaX}px, ${deltaY}px) scale(${scaleX}, ${scaleY})`,
          opacity: 0.35,
          borderRadius: '18px'
        },
        {
          transformOrigin: 'top left',
          transform: 'translate(0, 0) scale(1, 1)',
          opacity: 1,
          borderRadius: '24px'
        }
      ],
      {
        duration: 300, 
        easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
        fill: 'both'
      }
    );
  });
});

backBtn.addEventListener('click', showListView);
closeBtn.addEventListener('click', closeModalWithAnimation);

modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModalWithAnimation();
});

modal.addEventListener('cancel', (e) => {
  e.preventDefault();
  closeModalWithAnimation();
});

