document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('modal');
  const modalImg = document.getElementById('modalImg');
  const previews = document.querySelectorAll('.preview');

  // Modal Functionality
  previews.forEach(img => {
    img.onclick = () => {
      modalImg.src = img.getAttribute('data-full');
      modal.classList.remove('hidden');
    };
  });

  modal.onclick = () => {
    modal.classList.add('hidden');
  };

  // Step 1: Open Payment Section
  // FIXED: Changed }) to }; below
  document.getElementById('showPayment').onclick = () => {
    document.getElementById('paymentSection').classList.toggle('hidden');
  };

  // Step 2: Switch to Details Form
  document.getElementById('paidBtn').onclick = () => {
    document.getElementById('paymentSection').classList.add('hidden');
    document.getElementById('infoForm').classList.remove('hidden');
    
    // Scroll down to the form so the user sees it immediately
    window.scrollTo({
      top: document.getElementById('infoForm').offsetTop - 20,
      behavior: 'smooth'
    });
  };
});