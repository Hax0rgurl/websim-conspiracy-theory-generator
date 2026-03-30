// AI Helper Functions to replace websim APIs for GitHub deployment
async function generateText(messages, isJson = false) {
  const apiKey = document.getElementById('api-key') ? document.getElementById('api-key').value.trim() : '';
  
  if (!apiKey) {
    // Mock response if no API key
    if (isJson || messages[0].content.includes("JSON format only")) {
       return JSON.stringify({
         prompts: [
           { description: "Crazy conspiracy board with red string and polaroids", style: "realistic" },
           { description: "Top secret government facility hidden underground", style: "blueprint" },
           { description: "Alien technology mixed with ancient artifacts", style: "dramatic lighting" }
         ]
       });
    }
    
    if (messages[0].content.includes("research assistant")) {
      return "Research indicates multiple anomalies, strange coincidences, and unexplained data points surrounding this topic.";
    }

    const topicInput = document.getElementById('topic-input');
    const topic = topicInput ? topicInput.value : "THIS";
    return `LISTEN TO ME! THE MAINSTREAM MEDIA IS LYING TO YOU ABOUT ${topic.toUpperCase()}!\n\n- They want you to think it's perfectly normal.\n- The unclassified documents from 1984 prove otherwise!\n- I've seen the data, folks, and it's terrifying!\n\nBUT WAIT! THERE'S MORE!\n\nIt connects all the way to the top. The globalists are using this to control your mind through advanced frequencies!\n\nWAKE UP, SHEEPLE!`;
  }

  // Real OpenAI call
  const body = {
    model: "gpt-3.5-turbo",
    messages: messages
  };
  
  if (isJson) {
    body.response_format = { type: "json_object" };
  }

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`
    },
    body: JSON.stringify(body)
  });
  
  const data = await response.json();
  if (data.error) throw new Error(data.error.message);
  return data.choices[0].message.content;
}

async function generateImage(prompt) {
  const apiKey = document.getElementById('api-key') ? document.getElementById('api-key').value.trim() : '';
  
  if (!apiKey) {
    // Return a placeholder image
    return { url: 'IMG_2250.png' };
  }

  const response = await fetch('https://api.openai.com/v1/images/generations', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model: "dall-e-3",
      prompt: prompt,
      n: 1,
      size: "1024x1024"
    })
  });
  
  const data = await response.json();
  if (data.error) throw new Error(data.error.message);
  return { url: data.data[0].url };
}

const backgroundMusic = document.getElementById('backgroundMusic');
const toggleMusicBtn = document.getElementById('toggleMusic');
const volumeControl = document.getElementById('volumeControl');
const lengthSlider = document.getElementById('length-slider');
const lengthValue = document.getElementById('length-value');

let isPlaying = false;

toggleMusicBtn.addEventListener('click', () => {
  if (isPlaying) {
    backgroundMusic.pause();
    toggleMusicBtn.textContent = 'Play Music';
  } else {
    backgroundMusic.play();
    toggleMusicBtn.textContent = 'Pause Music';
  }
  isPlaying = !isPlaying;
});

volumeControl.addEventListener('input', (e) => {
  backgroundMusic.volume = e.target.value;
});

backgroundMusic.volume = 0.5; // Set initial volume

lengthSlider.addEventListener('input', () => {
  lengthValue.textContent = `${lengthSlider.value} words`;
});

let conversationHistory = [];

let currentChannel = 'game';

// Add channel switching functionality
document.querySelectorAll('.channel-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    // Update active button
    document.querySelectorAll('.channel-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    
    // Update channel
    currentChannel = btn.dataset.channel;
    
    // Update logo class
    const logo = document.querySelector('.logo');
    logo.className = `logo ${currentChannel}-theory`;
    
    // Update logo text
    logo.textContent = `${currentChannel.charAt(0).toUpperCase() + currentChannel.slice(1)} Theory Generator!`;
  });
});

// Add sound effects setup
const typeSounds = [
  new Audio('type1.wav'),
  new Audio('type2.wav'),
  new Audio('type3.wav')
];

let isTyping = false;
let textQueue = [];
let currentTextIndex = 0;

function playRandomTypeSound() {
  const sound = typeSounds[Math.floor(Math.random() * typeSounds.length)];
  sound.currentTime = 0;
  sound.volume = 0.2;
  sound.play();
}

function createContinueButton() {
  // Remove any existing continue button first
  const existingBtn = document.querySelector('.continue-btn');
  if (existingBtn) {
    existingBtn.remove();
  }

  const btn = document.createElement('button');
  btn.textContent = 'Continue';
  btn.className = 'continue-btn';
  btn.onclick = () => {
    btn.remove();
    typeNextSection();
  };
  document.getElementById('theory-container').appendChild(btn);
  
  // Scroll to make continue button visible
  btn.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

async function typeText(text) {
  const theoryText = document.getElementById('theory-text');
  const alex = document.getElementById('alex');
  const theoryContainer = document.getElementById('theory-container');
  
  isTyping = true;
  alex.classList.add('talking');
  alex.classList.add('raging');
  
  // More aggressive typing animation
  const audio = new Audio('type1.wav');
  audio.volume = 0.5 + Math.random() * 0.5;
  
  if (text.startsWith('<div class="theory-image">')) {
    // If this is an image element, insert it directly
    theoryText.innerHTML += text;
    theoryContainer.scrollTop = theoryContainer.scrollHeight;
    await new Promise(resolve => setTimeout(resolve, 500));
  } else {
    // Regular text typing logic
    const words = text.split(' ');
    for (let i = 0; i < words.length && isTyping; i++) {
      const word = words[i];
      if (word.startsWith('-') || word.startsWith('•')) {
        theoryText.innerHTML += '<br>• ' + word.substring(1);
      } else {
        theoryText.innerHTML += (i > 0 ? ' ' : '') + word;
      }
      
      audio.play();
      theoryContainer.scrollTop = theoryContainer.scrollHeight;
      
      const containerRect = theoryContainer.getBoundingClientRect();
      if (containerRect.bottom > window.innerHeight) {
        window.scrollTo({
          top: window.scrollY + (containerRect.bottom - window.innerHeight) + 100,
          behavior: 'smooth'
        });
      }
      
      // Add random capslock
      text = text.split(' ').map(wd => Math.random() > 0.6 ? wd.toUpperCase() : wd).join(' ');
      
      // Add signature catchphrases
      if (Math.random() > 0.7) text += " WAKE UP SHEEPLE!";
      
      // Add red highlights
      text = text.replace(/government|globalist/g, '<span style="color: red">$&</span>');
      
      await new Promise(resolve => setTimeout(resolve, 100));
    }
  }

  alex.classList.remove('talking');
  alex.classList.remove('raging');
  isTyping = false;
  
  if (currentTextIndex < textQueue.length - 1) {
    createContinueButton();
  }

  // After typing is complete, if this was the last section
  if (currentTextIndex >= textQueue.length) {
    showGenerateNewButton();
  }
}

function typeNextSection() {
  if (currentTextIndex < textQueue.length) {
    typeText(textQueue[currentTextIndex]);
    currentTextIndex++;
  }
}

async function generateTheory() {
  const topicInput = document.getElementById('topic-input');
  const theoryContainer = document.getElementById('theory-container');
  const theoryText = document.getElementById('theory-text');
  const loading = document.getElementById('loading');
  const alex = document.getElementById('alex');
  const theoryLength = parseInt(lengthSlider.value);
  
  if (!topicInput.value.trim()) {
    alert('Please enter a topic first!');
    return;
  }

  // Start MatPat talking animation and show loading
  alex.classList.add('talking');
  loading.style.display = 'flex';
  theoryContainer.style.display = 'none';

  try {
    // Get background information about the topic
    const researchMessage = {
      role: "user",
      content: `Research and provide key facts, statistics, history, and interesting details about: ${topicInput.value}. Focus on surprising connections and little-known facts that could form the basis of an interesting theory.`
    };

    const researchText = await generateText([
      {
        role: "system",
        content: "You are a research assistant. Provide detailed, factual information about the topic, including statistics, history, and interesting connections. Focus on unusual or surprising facts that could form the basis of an interesting theory."
      },
      researchMessage
    ]);

    // Generate image prompts based on the topic and research
    const imagePromptText = await generateText([
      {
        role: "system",
        content: `Generate 3 detailed image prompts that would illustrate key aspects of a theory about: ${topicInput.value}
        Based on this research: "${researchText}"
        
        Respond in JSON format only:
        {
          "prompts": [
            {
              "description": "string",
              "style": "string" // e.g. "realistic", "artistic", "diagram", etc
            }
          ]
        }`
      }
    ], true);

    const imagePrompts = JSON.parse(imagePromptText).prompts;
    
    // Pre-generate images while theory is being created
    const imagePromises = imagePrompts.map(prompt => 
      generateImage(`${prompt.description}, ${prompt.style} style`)
    );

    // Generate the theory text
    const newMessage = {
      role: "user", 
      content: `Using this research: "${researchText}", generate a conspiracy theory about: ${topicInput.value}`
    };
    
    conversationHistory.push(newMessage);
    conversationHistory = conversationHistory.slice(-5);

    const systemPrompts = {
      game: `You are Alex Jones from Infowars. Create a crazy conspiracy theory in his signature ranting, all-caps, and passionate delivery. Claim everything is a globalist puppet, reference secret societies, and make wild connections between disparate things. End with "Wake up, sheeple!"`
    };

    const completionText = await generateText([
      {
        role: "system",
        content: `${systemPrompts.game}
          Include lots of "BUT WAIT!" moments, references to science/math/history, and wild but seemingly logical connections.
          
          Format your response with clear sections and bullet points like this:
          - Start with an attention-grabbing introduction
          - Use bullet points for listing evidence or key points
          - Include at least 2-3 main sections with supporting bullet points
          - Add dramatic "BUT WAIT!" revelations between sections
          - Include numerical data or statistics when relevant
          - End with a mind-blowing conclusion
          
          Always end with "Wake up, sheeple!"
          Keep responses approximately ${theoryLength} words.
          Be energetic, use caps lock for emphasis occasionally, and maintain a fun, engaging tone.
          Reference specific facts from the research to make your theory more credible.`
      },
      ...conversationHistory
    ]);

    // Wait for images to complete generating
    const generatedImages = await Promise.all(imagePromises);
    
    // Modify text queue processing to insert images
    textQueue = splitIntoSections(completionText);
    
    // Insert image placeholders at regular intervals
    const sectionsPerImage = Math.floor(textQueue.length / generatedImages.length);
    generatedImages.forEach((img, index) => {
      const position = (index + 1) * sectionsPerImage;
      if (position < textQueue.length) {
        textQueue.splice(position, 0, `<div class="theory-image"><img src="${img.url}" alt="Theory illustration" style="width:100%; height:100%; object-fit:cover;"></div>`);
      }
    });

    // Stop MatPat talking animation and hide loading
    alex.classList.remove('talking');
    loading.style.display = 'none';
    theoryContainer.style.display = 'block';
    
    // Clear previous text and prepare container
    theoryText.innerHTML = '';
    theoryContainer.scrollTop = 0; // Reset scroll position
    
    // Scroll container into view
    theoryContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
    
    // Reset text state
    currentTextIndex = 0;
    isTyping = false;
    
    // Add birthday theme to theory container
    theoryContainer.classList.add('theory-birthday');
    
    // Start with first section
    typeNextSection();
    
    conversationHistory.push({ role: "assistant", content: completionText });
    
  } catch (error) {
    // Stop MatPat talking animation on error
    alex.classList.remove('talking');
    console.error('Error:', error);
    loading.style.display = 'none';
    theoryText.textContent = 'Oops! Something went wrong generating the theory. Please try again!';
    theoryContainer.style.display = 'block';
  }
}

function splitIntoSections(text) {
  // Split text into sections based on bullet points and paragraphs
  return text.split(/(?=[-•]|\n\n)/).map(section => section.trim()).filter(section => section);
}

window.generateTheory = generateTheory;

function showGenerateNewButton() {
  const generateNewBtn = document.getElementById('generateNew');
  generateNewBtn.style.display = 'block';
  generateNewBtn.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function closeCelebration() {
  const popup = document.getElementById('celebrationPopup');
  popup.style.display = 'none';
  
  // Launch confetti when closing the popup
  confetti({
    particleCount: 150,
    spread: 70,
    origin: { y: 0.6 }
  });
}

window.closeCelebration = closeCelebration;

function animateHammerAndReset() {
  const hammer = document.getElementById('hammer');
  const alex = document.getElementById('alex');
  const theoryContainer = document.getElementById('theory-container');
  const topicInput = document.getElementById('topic-input');
  const generateNewBtn = document.getElementById('generateNew');

  // Get positions for animation
  const alexRect = alex.getBoundingClientRect();
  const inputRect = topicInput.getBoundingClientRect();

  // Position hammer at Alex
  hammer.style.left = `${alexRect.left}px`;
  hammer.style.top = `${alexRect.top}px`;
  hammer.style.opacity = '1';

  // Animate hammer swing
  setTimeout(() => {
    hammer.style.left = `${inputRect.left + inputRect.width/2}px`;
    hammer.style.top = `${inputRect.top + inputRect.height/2}px`;
    hammer.classList.add('active');

    // Collapse theory container
    theoryContainer.classList.add('theory-container-collapse');

    // Reset everything after animation
    setTimeout(() => {
      hammer.classList.remove('active');
      hammer.style.opacity = '0';
      theoryContainer.style.display = 'none';
      theoryContainer.classList.remove('theory-container-collapse');
      generateNewBtn.style.display = 'none';
      theoryText.innerHTML = '';
      topicInput.value = '';
      currentTextIndex = 0;
      textQueue = [];
    }, 1000);
  }, 100);
}

document.getElementById('generateNew').addEventListener('click', animateHammerAndReset);

document.querySelectorAll('.channel-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    // Update active button
    document.querySelectorAll('.channel-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    
    // Update channel
    currentChannel = btn.dataset.channel;
    
    // Update logo class
    const logo = document.querySelector('.logo');
    logo.className = `logo ${currentChannel}-theory`;
    
    // Update logo text
    logo.textContent = `Conspiracy Generator!`;
  });
});