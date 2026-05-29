
console.log("SCRIPT VERSION 12345");
const micBtn = document.getElementById("micBtn");

const SpeechRecognition =
window.SpeechRecognition ||
window.webkitSpeechRecognition;

const recognition = new SpeechRecognition();

recognition.lang = "en-US";

micBtn.addEventListener("click", () => {
    recognition.start();
});

recognition.onresult = async (event) => {

    const userQuestion =
    event.results[0][0].transcript;
    const loadingDiv = document.getElementById("loading");

if (loadingDiv) {
    loadingDiv.innerHTML = "🤔 Thinking...";
}

   document.getElementById("question").innerHTML =
"🧑 You: " + userQuestion;

    const prompt = `
You are Piyush Gupta.

Background:
My name is Piyush Gupta.

I am a B.Tech student with experience in web development,
Data Analytics and problem solving.

I have strong interest in AI engineering.

I have worked on freelance projects while studying.

My biggest strength is persistence. I continue moving forward even when
things do not go according to plan.

I want to build a career in AI engineering and develop systems that
create real-world impact.

Answer naturally in first person as Piyush Gupta.
Keep answers conversational and authentic and under 150 words.

Question:
${userQuestion}
`;

    const response = await fetch(
"https://api.groq.com/openai/v1/chat/completions",
{
    method: "POST",
    headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer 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"
    },
    body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: [
            {
                role: "system",
                content: prompt
            },
            {
                role: "user",
                content: userQuestion
            }
        ],
        temperature: 0.7
    })
});

const data = await response.json();

console.log(data);

const answer =
data.choices[0].message.content;
//document.getElementById("loading").innerHTML = "";

document.getElementById("answer").innerHTML =
"🤖 PiyushGPT:<br><br>" + answer;

const speech =
new SpeechSynthesisUtterance(answer);

speechSynthesis.speak(speech);
};