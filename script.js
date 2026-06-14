(function () {
  'use strict';

  const screens = {
    intro: document.getElementById('introScreen'),
    letter: document.getElementById('letterScreen'),
    yes: document.getElementById('yesScreen'),
    friend: document.getElementById('friendScreen'),
  };

  const petalsLayer = document.getElementById('petalsLayer');
  const heartsLayer = document.getElementById('heartsLayer');

  function createPetals(count) {
    petalsLayer.innerHTML = '';
    for (let i = 0; i < count; i++) {
      const petal = document.createElement('div');
      petal.className = 'petal';
      petal.style.setProperty('--size', `${8 + Math.random() * 14}px`);
      petal.style.setProperty('--duration', `${10 + Math.random() * 14}s`);
      petal.style.setProperty('--delay', `${Math.random() * 12}s`);
      petal.style.setProperty('--drift', `${-60 + Math.random() * 120}px`);
      petal.style.setProperty('--rotation', `${Math.random() * 360}deg`);
      petal.style.setProperty('--opacity', `${0.3 + Math.random() * 0.4}`);
      petal.style.left = `${Math.random() * 100}%`;
      petalsLayer.appendChild(petal);
    }
  }

  function createHearts(count) {
    heartsLayer.innerHTML = '';
    const hearts = ['💛', '💕', '🩷', '✨', '💛'];
    for (let i = 0; i < count; i++) {
      const heart = document.createElement('div');
      heart.className = 'heart';
      heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
      heart.style.setProperty('--size', `${16 + Math.random() * 20}px`);
      heart.style.setProperty('--duration', `${5 + Math.random() * 6}s`);
      heart.style.setProperty('--delay', `${Math.random() * 8}s`);
      heart.style.setProperty('--rotation', `${-20 + Math.random() * 40}deg`);
      heart.style.setProperty('--opacity', `${0.5 + Math.random() * 0.4}`);
      heart.style.left = `${5 + Math.random() * 90}%`;
      heart.style.fontSize = `${16 + Math.random() * 22}px`;
      heartsLayer.appendChild(heart);
    }
  }

  function showScreen(name) {
    Object.values(screens).forEach((screen) => screen.classList.remove('active'));
    screens[name].classList.add('active');

    if (name === 'yes') {
      createHearts(18);
    }
  }

  document.getElementById('introBtn').addEventListener('click', () => {
    showScreen('letter');
  });

  document.getElementById('yesBtn').addEventListener('click', () => {
    showScreen('yes');
  });

  document.getElementById('friendBtn').addEventListener('click', () => {
    showScreen('friend');
  });

  createPetals(24);
})();
