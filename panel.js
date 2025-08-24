document.getElementById('cred-form').addEventListener('submit', async e => {
  e.preventDefault();
  const data = {
    trendyol: document.getElementById('trendyol').value,
    hepsiburada: document.getElementById('hepsiburada').value,
    amazon: document.getElementById('amazon').value
  };
  const res = await fetch('/credentials', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  if (res.ok) {
    alert('Bilgiler kaydedildi ve asistan başlatıldı (demo).');
  } else {
    alert('Bilgiler kaydedilemedi.');
  }
});
