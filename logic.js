// Her dersin "Логика" kutusu: kök + ek blokları ve tek cümlelik mantık.
window.MANTIK = {
  2: { t: 'Аффикс показывает, кого вы спрашиваете.', r: [['Nasıl', 'sın', 'ты'], ['Nasıl', 'sınız', 'вы, вежливо'], ['İyi', 'yim', 'я в порядке']] },
  3: { t: 'Гласная аффикса подстраивается под последнюю гласную слова.', r: [['ev', 'ler', 'e, поэтому -ler'], ['okul', 'lar', 'u, поэтому -lar'], ['göz', 'ler', 'ö, поэтому -ler']] },
  4: { t: 'Слово «быть» прячется в аффиксе.', r: [['Öğrenci', 'yim', 'я студент'], ['Kırgız', 'ım', 'я кыргыз'], ['Türk', 'üm', 'я турок']] },
  5: { t: 'Вежливая форма: -n на конце.', r: [['Sağ ol', '', 'ты'], ['Sağ ol', 'un', 'вежливо']] },
  6: { t: 'Частица стоит после слова, о котором вопрос.', r: [['Bu çay', ' mı?', 'это чай?'], ['Öğrenci', ' misin?', 'ты студент?']] },
  7: { t: 'Личный аффикс переходит на değil.', r: [['Türk değil', 'im', 'я не турок'], ['Öğrenci değil', 'sin', 'ты не студент']] },
  8: { t: 'Bu близко, şu чуть дальше, o далеко.', r: [['Bura', 'sı', 'здесь, это место'], ['Ora', 'sı', 'там, то место']] },
  9: { t: 'Var и yok стоят в конце и не меняются.', r: [['Çay', ' var.', 'есть чай'], ['Su', ' var mı?', 'есть вода?']] },
  10: { t: 'Вопрос подсказывает ответ: nere + de? ev + de.', r: [['ev', 'de', 'дома'], ['okul', 'da', 'в школе'], ['kitap', 'ta', 'в книге']] },
  11: { t: 'Сначала десятки, потом единицы.', r: [['kırk', ' yedi', '47'], ['yirmi', ' beş', '25']] },
  12: { t: 'После числа множественного числа нет.', r: [['kitap', 'lar', 'книги'], ['iki kitap', '', 'две книги']] }
};
// İngilizce sürüm için aynı kutular.
window.MANTIK_EN = {
  2: { t: 'The ending shows who you are asking.', r: [['Nasıl', 'sın', 'How are you? (to a friend)'], ['Nasıl', 'sınız', 'How are you? (polite)'], ['İyi', 'yim', "I'm fine"]] },
  3: { t: 'The vowel of the ending follows the last vowel of the word.', r: [['ev', 'ler', 'e, so -ler'], ['okul', 'lar', 'u, so -lar'], ['göz', 'ler', 'ö, so -ler']] },
  4: { t: '"To be" hides in the ending.', r: [['Öğrenci', 'yim', "I'm a student"], ['Kırgız', 'ım', "I'm Kyrgyz"], ['Türk', 'üm', "I'm Turkish"]] },
  5: { t: 'The polite form has -n at the end.', r: [['Sağ ol', '', 'to a friend'], ['Sağ ol', 'un', 'polite']] },
  6: { t: 'The particle goes after the word you are asking about.', r: [['Bu çay', ' mı?', 'Is this tea?'], ['Öğrenci', ' misin?', 'Are you a student?']] },
  7: { t: 'The personal ending moves onto değil.', r: [['Türk değil', 'im', "I'm not Turkish"], ['Öğrenci değil', 'sin', "You aren't a student"]] },
  8: { t: 'Bu is near, şu a little farther, o far away.', r: [['Bura', 'sı', 'this place, here'], ['Ora', 'sı', 'that place, there']] },
  9: { t: 'Var and yok go at the end and never change.', r: [['Çay', ' var.', 'There is tea'], ['Su', ' var mı?', 'Is there any water?']] },
  10: { t: 'The question gives you a hint: nere + de? ev + de.', r: [['ev', 'de', 'at home'], ['okul', 'da', 'at school'], ['kitap', 'ta', 'in the book']] },
  11: { t: 'Tens first, then ones.', r: [['kırk', ' yedi', '47'], ['yirmi', ' beş', '25']] },
  12: { t: 'No plural after a number.', r: [['kitap', 'lar', 'books'], ['iki kitap', '', 'two books']] }
};
