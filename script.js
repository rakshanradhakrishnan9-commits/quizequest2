// Each question contains the question, four options and the correct option index.
const questions = {
 'General Knowledge': [
 ['What is the capital of India?', ['Mumbai','New Delhi','Chennai','Kolkata'],1],
 ['Which is the largest planet?', ['Earth','Mars','Jupiter','Venus'],2],
 ['How many continents are there?', ['Five','Six','Seven','Eight'],2],
 ['Which ocean is the largest?', ['Indian','Pacific','Atlantic','Arctic'],1],
 ['What is the national animal of India?', ['Lion','Elephant','Tiger','Deer'],2]],
 'Python': [
 ['Which keyword defines a function?', ['func','def','function','define'],1],
 ['What is the output of 2 ** 3?', ['6','8','9','5'],1],
 ['Which type stores True or False?', ['int','str','bool','float'],2],
 ['Which function displays output?', ['input()','print()','len()','type()'],1],
 ['Which collection is mutable?', ['tuple','string','list','int'],2]],
 'Computer Science': [
 ['What does CPU stand for?', ['Central Processing Unit','Computer Power Unit','Central Program Utility','Control Processing User'],0],
 ['Which is an input device?', ['Monitor','Printer','Keyboard','Speaker'],2],
 ['Which memory is volatile?', ['ROM','RAM','SSD','Hard disk'],1],
 ['Binary numbers use which digits?', ['1 and 2','0 and 1','0 to 9','2 and 3'],1],
 ['Which language is used to query databases?', ['HTML','CSS','SQL','XML'],2]],
 'Mathematics': [
 ['What is 12 × 8?', ['86','96','108','88'],1],
 ['What is the square root of 81?', ['7','8','9','10'],2],
 ['What is 25% of 200?', ['25','40','50','75'],2],
 ['Solve x + 5 = 12.', ['5','6','7','8'],2],
 ['What is the sum of angles in a triangle?', ['90°','180°','270°','360°'],1]]
};
let current, index, answers;
const get = id => document.getElementById(id);
function show(page) { ['home','quiz','result'].forEach(id => get(id).hidden = id !== page); }
function home() { show('home'); }
Object.keys(questions).forEach(name => {
 const card = document.createElement('div'); card.className = 'category';
 const title = document.createElement('h3'); title.textContent = name;
 const info = document.createElement('p'); info.textContent = '5 multiple-choice questions';
 const button = document.createElement('button'); button.textContent = 'Start Quiz'; button.onclick = () => start(name);
 card.append(title, info, button); get('categories').append(card);
});
function start(name) { current = name; index = 0; answers = Array(questions[name].length).fill(null); show('quiz'); displayQuestion(); }
function displayQuestion() {
 const [question, options] = questions[current][index];
 get('category').textContent = current;
 get('progress').textContent = `Question ${index + 1} of ${answers.length}`;
 get('bar').max = answers.length; get('bar').value = index + 1;
 get('question').textContent = question; get('options').replaceChildren(); get('notice').textContent = '';
 options.forEach((option, i) => {
  const label = document.createElement('label'); label.className = 'option';
  const radio = document.createElement('input'); radio.type = 'radio'; radio.name = 'answer'; radio.checked = answers[index] === i;
  radio.onchange = () => { answers[index] = i; get('notice').textContent = ''; };
  label.append(radio, ' ' + option); get('options').append(label);
 });
 get('prev').disabled = index === 0; get('next').textContent = index === answers.length - 1 ? 'Submit Quiz' : 'Next';
}
function previous() { if (index > 0) { index--; displayQuestion(); } }
function next() {
 if (answers[index] === null) { get('notice').textContent = 'Please select an answer.'; return; }
 if (index < answers.length - 1) { index++; displayQuestion(); } else finish();
}
function finish() {
 let score = 0; get('review').replaceChildren();
 questions[current].forEach(([q, options, correct], i) => {
  const right = answers[i] === correct; if (right) score++;
  const p = document.createElement('p'); p.className = right ? 'correct' : 'wrong';
  p.textContent = `${i+1}. ${q} — Your answer: ${options[answers[i]]}. Correct answer: ${options[correct]}.`;
  get('review').append(p);
 });
 get('score').textContent = `Your score: ${score} / ${answers.length} (${score / answers.length * 100}%)`;
 get('feedback').textContent = score >= 4 ? 'Well done!' : 'Keep practising!'; show('result');
}
