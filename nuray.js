document.getElementById('wholesaleForm').addEventListener('submit', function(event) {
    // 1. Отменяем стандартную перезагрузку страницы при отправке формы
    event.preventDefault();

    // 2. Получаем значения из полей формы
    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const comment = document.getElementById('comment').value.trim();

    // 3. Формируем объект с данными
    const formData = {
        name: name,
        phone: phone,
        comment: comment
    };

    // Выводим данные в консоль браузера для проверки
    console.log('Данные готовы к отправке:', formData);

    // 4. Пример отправки данных на сервер через fetch API
    /*
    fetch('https://your-api-endpoint.com', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
    })
    .then(response => response.json())
    .then(data => {
        alert('Заявка успешно отправлена!');
        document.getElementById('wholesaleForm').reset(); // Очистка формы
    })
    .catch(error => {
        console.error('Ошибка:', error);
        alert('Произошла ошибка при отправке.');
    });
    */

    // Временное уведомление для демонстрации работы:
    // alert(Спасибо, ${name}! Ваша заявка принята. Мы свяжемся с вами по телефону: ${phone});
    
    // Очищаем форму после успешной отправки
    this.reset();
});