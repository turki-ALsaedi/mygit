// Complete JS for full functionality - Yusr Loan Platform

// Show section navigation
function showSection(id) {
  document.querySelectorAll('#sections > section').forEach(s => s.classList.add('hidden'));
  document.getElementById(id).classList.remove('hidden');
  if (id === 'loans') switchTab('business', null); // Default to business tab
}

// Modal controls
function openWaqfModal() {
  document.getElementById('waqf-modal').classList.remove('hidden');
}
function closeWaqfModal() {
  document.getElementById('waqf-modal').classList.add('hidden');
}
function openDonateModal() {
  document.getElementById('donate-modal').classList.remove('hidden');
}
function closeDonateModal() {
  document.getElementById('donate-modal').classList.add('hidden');
}

// Loan tabs switching
function switchTab(tabId, button) {
  // Hide all tabs
  ['business', 'marriage', 'education'].forEach(id => {
    const content = document.getElementById(id);
    if (content) content.style.display = 'none';
  });
  // Show selected tab
  const activeTab = document.getElementById(tabId);
  if (activeTab) activeTab.style.display = 'grid';
  
  // Update button styles
  document.querySelectorAll('[onclick*="switchTab"]').forEach(btn => {
    btn.classList.remove('bg-emerald', 'text-white', 'shadow-lg');
    btn.classList.add('bg-white', 'text-gray-700', 'border-2', 'border-emerald');
  });
  if (button) {
    button.classList.remove('bg-white', 'text-gray-700', 'border-2', 'border-emerald');
    button.classList.add('bg-emerald', 'text-white', 'shadow-lg');
  }
  
  // Animate progress bars on tab switch
  setTimeout(animateProgress, 200);
}

// Progress bar animation
function animateProgress() {
  document.querySelectorAll('.bg-emerald, .bg-gold').forEach(bar => {
    if (bar.style.width) {
      const targetWidth = bar.style.width;
      bar.style.width = '0%';
      bar.style.transition = 'width 1s ease-in-out';
      setTimeout(() => {
        bar.style.width = targetWidth;
      }, 100);
    }
  });
}

// Contract page animation sequence
function startContractAnimation() {
  const steps = [
    { text: 'تم التبرع بنجاح', color: 'text-emerald' },
    { text: 'جاري إنشاء العقد', color: 'text-gold' },
    { text: 'تم توثيق العقد والصك', color: 'text-emerald font-bold' }
  ];
  let stepIndex = 0;
  const stepEl = document.querySelector('#contract .text-xl');
  const titleEl = document.querySelector('#contract h2');
  
  const interval = setInterval(() => {
    if (stepEl && titleEl && stepIndex < steps.length) {
      titleEl.textContent = steps[stepIndex].text;
      titleEl.className = `text-3xl font-bold mb-4 ${steps[stepIndex].color}`;
      stepIndex++;
    } else {
      clearInterval(interval);
      // Final stamp glow
      const stamp = document.querySelector('#contract .glass');
      if (stamp) stamp.classList.add('animate-pulse', 'ring-4', 'ring-emerald/50');
    }
  }, 2000);
}

// Badges hover effects
document.addEventListener('DOMContentLoaded', () => {
  // Badges hover
  document.querySelectorAll('#badges .w-16').forEach(badge => {
    badge.addEventListener('mouseenter', () => {
      badge.style.transform = 'rotate(0deg) scale(1.1)';
      badge.style.transition = 'transform 0.3s ease';
    });
    badge.addEventListener('mouseleave', () => {
      badge.style.transform = 'rotate(12deg) scale(1)';
    });
  });
  
  showSection('home');
  animateProgress();
  
  // Auto slider for home loans
  let slideIndex = 0;
  const homeCards = document.querySelectorAll('#home .glass');
  setInterval(() => {
    homeCards.forEach((card, i) => {
      card.style.transform = i === slideIndex ? 'scale(1.05)' : 'scale(1)';
      card.style.transition = 'transform 0.5s ease';
    });
    slideIndex = (slideIndex + 1) % homeCards.length;
  }, 4000);
  
  // Contact form enhanced
  const contactForm = document.querySelector('#contact form');
  if (contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      const name = e.target.querySelector('input[placeholder*="الاسم"]').value.trim();
      const email = e.target.querySelector('input[placeholder*="البريد"]').value.trim();
      const phone = e.target.querySelector('input[placeholder*="الهاتف"]').value.trim();
      if (name && email && phone.match(/^[0-9]{10,}$/)) {
        alert('تم إرسال استفسارك بنجاح! سنرد عليك قريباً.');
        e.target.reset();
      } else {
        alert('يرجى ملء جميع الحقول بشكل صحيح (رقم الهاتف 10 أرقام على الأقل).');
      }
    });
  }
  
  // Donate modal enhanced
  const donateBtn = document.querySelector('#donate-modal button:nth-of-type(2)');
  if (donateBtn) {
    donateBtn.onclick = () => {
      const amount = parseInt(document.querySelector('#donate-modal input').value);
      if (amount && amount > 0) {
        alert(`شكراً لك! تم التبرع بـ ${amount} ريال بنجاح. سيتم توثيق العقد الإلكتروني تلقائياً.`);
        closeDonateModal();
        window.location.href = 'contract.html';
      } else {
        alert('يرجى إدخال مبلغ صحيح أكبر من صفر.');
      }
    };
  }
  
  // Waqf validation
});

// Waqf donate with animation
function waqfDonate() {
  const amount = parseInt(document.getElementById('waqf-amount').value);
  if (amount && amount > 0) {
    document.querySelector('#waqf-modal button').textContent = 'جاري التبرع...';
    setTimeout(() => {
      alert(`ماشاء الله! تم التبرع بـ ${amount} ريال لصندوق يسر الوقفي. جزاك الله خيراً وبارك في مالك.`);
      closeWaqfModal();
      document.getElementById('waqf-amount').value = '';
      document.querySelector('#waqf-modal button').textContent = 'إغلاق';
    }, 1500);
  } else {
    alert('يرجى إدخال مبلغ صحيح.');
  }
}



