document.querySelectorAll('.faq-item').forEach((item) => {
  const summary = item.querySelector('.faq-question') as HTMLElement;
  const answer = item.querySelector('.faq-answer') as HTMLElement;
  const icon = item.querySelector('.faq-icon') as HTMLElement;

  if (!summary || !answer) return;

  summary.addEventListener('click', () => {
    const isOpen = answer.style.maxHeight && answer.style.maxHeight !== '0px';

    // Close all others
    document.querySelectorAll('.faq-item').forEach((other) => {
      const otherAnswer = other.querySelector('.faq-answer') as HTMLElement;
      const otherIcon = other.querySelector('.faq-icon') as HTMLElement;
      if (otherAnswer && other !== item) {
        otherAnswer.style.maxHeight = '0px';
        if (otherIcon) otherIcon.style.transform = 'rotate(0deg)';
      }
    });

    if (isOpen) {
      answer.style.maxHeight = '0px';
      if (icon) icon.style.transform = 'rotate(0deg)';
    } else {
      answer.style.maxHeight = answer.scrollHeight + 'px';
      if (icon) icon.style.transform = 'rotate(180deg)';
    }
  });
});
