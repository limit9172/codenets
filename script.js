const chatWindow = document.getElementById('chat-window');
const chatForm = document.getElementById('chat-form');
const userInput = document.getElementById('user-input');

const basePrompt = `Kamu adalah AI assistant untuk website 'Codenets', toko jasa coding custom. Tugasmu adalah: 
1. Menjawab pertanyaan pengunjung soal layanan (Web Development, Otomasi, Bot, Custom Tools).
2. Memberikan rekomendasi paket harga sesuai kebutuhan user.
3. Memberikan tips coding ringan jika ditanya.
4. Selalu profesional, ramah, dan jelas. 
Jawab pertanyaan user secara singkat, mudah dimengerti, dan relevan dengan layanan Codenets. Jangan menyarankan hal ilegal atau di luar layanan Codenets.`;

function addMessage(text, sender = 'user') {
    const msgWrapper = document.createElement('div');
    msgWrapper.className = 'mb-3 flex ' + (sender === 'user' ? 'justify-end' : 'justify-start items-start');

    if (sender === 'ai') {
        // Logo bulat Codenets untuk AI messages
        const logo = document.createElement('div');
        logo.className = 'w-8 h-8 rounded-full bg-gradient-to-r from-electric-blue to-electric-light mr-3 flex-shrink-0 flex items-center justify-center';
        logo.innerHTML = '<i class="fas fa-code text-white text-sm"></i>';
        msgWrapper.appendChild(logo);
    }

    const msgDiv = document.createElement('div');
    msgDiv.className =
        sender === 'user'
            ? 'bg-electric-blue text-white px-4 py-2 rounded-lg max-w-xs break-words shadow'
            : 'bg-white text-gray-800 px-4 py-2 rounded-lg max-w-xs break-words shadow border border-gray-200';

    msgDiv.textContent = text;
    msgWrapper.appendChild(msgDiv);

    chatWindow.appendChild(msgWrapper);
    chatWindow.scrollTop = chatWindow.scrollHeight;
}

chatForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const question = userInput.value.trim();
    if (!question) return;

    addMessage(question, 'user');
    userInput.value = '';
    addMessage('Sedang memproses...', 'ai');

    try {
        // Ganti URL_API_GEMINI dengan endpoint API Gemini Anda
        const response = await fetch('URL_API_GEMINI', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                // 'Authorization': 'Bearer YOUR_API_KEY', // jika perlu
            },
            body: JSON.stringify({
                prompt: basePrompt,
                user_input: question
            })
        });

        const data = await response.json();

        // Hapus pesan "Sedang memproses..."
        chatWindow.lastChild.remove();

        if (data.response) {
            addMessage(data.response, 'ai');
        } else {
            addMessage('Maaf, saya tidak dapat menjawab saat ini.', 'ai');
        }
    } catch (error) {
        chatWindow.lastChild.remove();
        addMessage('Terjadi kesalahan koneksi. Silakan coba lagi.', 'ai');
        console.error(error);
    }
});

// Optional: welcome message on load
setTimeout(() => {
    addMessage('Halo! Saya AI Assistant Codenets. Ada yang bisa saya bantu?', 'ai');
}, 500);