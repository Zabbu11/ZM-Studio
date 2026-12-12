<!DOCTYPE html>
<html>
<head>
<title>ZM Studio</title>
</head>
<body>
<form id="leadForm">
<input type="text" id="name" placeholder="Name" required>
<input type="tel" id="phone" placeholder="Phone" required>
<input type="date" id="eventDate" required>
<input type="text" id="city" placeholder="City" required>
<select id="package">
<option value="Silver Essential">Silver Essential — 40,000</option>
<option value="Complete Wedding">Complete Wedding — 85,000</option>
<option value="Luxury Multi-Day">Luxury Multi-Day — 1,45,000</option>
</select>
<input type="text" id="notes" placeholder="Notes">
<button type="submit">Submit</button>
</form>
<script>
document.getElementById('leadForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const url = 'https://script.google.com/macros/s/AKfycbwVncidAomgjCCRJt0uEcA9XhwYgEyqbGtthwWE75sUeuwiZnnsf5KBCHnua_Xs3kPnMQ/exec';
  
  const data = {
    name: document.getElementById('name').value,
    phone: document.getElementById('phone').value,
    eventDate: document.getElementById('eventDate').value,
    city: document.getElementById('city').value,
    package: document.getElementById('package').value,
    notes: document.getElementById('notes').value
  };

  fetch(url, {
    method: 'POST',
    body: JSON.stringify(data)
  })
  .then(() => alert('Lead added!'))
  .catch(error => console.error('Error:', error));
});
</script>
</body>
</html>