// 1. Функция для выбора случайной категории
function chooseRandomCategory(categories) {
  var randomArrayIndex = Math.floor(Math.random() * categories.length);
  return categories[randomArrayIndex];
}

// 2. В функции, которая обрабатывает загрузку домашней страницы:
// Находим место, где происходит вставка HTML домашней страницы (homeHtml)
// Перед тем как вставить homeHtml на страницу, нужно заменить плейсхолдер {{randomCategoryShortName}}

var chosenCategoryShortName = chooseRandomCategory(allCategories).short_name;

// Заменяем строку-заполнитель в HTML коде на реальный короткий заголовок категории
var homeHtmlToInsert = insertProperty(homeHtml, "randomCategoryShortName", chosenCategoryShortName);

// Вставляем обновленный HTML в основной блок
insertHtml("#main-content", homeHtmlToInsert);