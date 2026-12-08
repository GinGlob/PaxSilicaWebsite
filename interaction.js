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

