import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Dumbbell, Sparkles, Phone } from 'lucide-react';
import './FitnessChatbot.css';

const FitnessChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Hi! I'm your Fitzo AI assistant. Ask me anything about fitness, workouts, nutrition, or our gym!", sender: 'bot' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const fitnessKnowledge = {
    workout: [
      "For beginners, start with 3-4 days per week of 30-45 minute workouts combining cardio and strength training.",
      "A good workout routine includes: Warm-up (5-10 min), Main workout (30-40 min), Cool-down (5-10 min).",
      "Try our classes: HIIT, Yoga, Strength Training, Cardio, and Zumba!"
    ],
    diet: [
      "Balanced diet: 40% carbs, 30% protein, 30% healthy fats. Drink 8-10 glasses of water daily.",
      "Pre-workout: Eat 1-2 hours before with carbs and protein. Post-workout: Protein within 30 minutes.",
      "Avoid processed foods, sugary drinks. Focus on whole foods, lean proteins, fruits, and vegetables."
    ],
    weight: [
      "Weight loss: Create calorie deficit (500 cal/day = 1 lb/week). Combine cardio + strength training.",
      "Weight gain: Calorie surplus with protein-rich diet. Focus on compound exercises and progressive overload.",
      "Track your progress weekly, not daily. Weight fluctuates naturally."
    ],
    muscle: [
      "Build muscle: Progressive overload, 8-12 reps, 3-4 sets. Rest 48 hours between muscle groups.",
      "Protein intake: 1.6-2.2g per kg body weight. Include chicken, fish, eggs, legumes, and protein shakes.",
      "Consistency is key! Results take 8-12 weeks of dedicated training."
    ],
    cardio: [
      "Cardio benefits: Burns calories, improves heart health, boosts endurance and mood.",
      "Mix it up: Running, cycling, swimming, HIIT. Aim for 150 min moderate or 75 min intense per week.",
      "Best time: Morning for fat burn, evening for performance. Choose what fits your schedule!"
    ],
    gym: [
      "Our gym offers: Modern equipment, expert trainers, group classes, and personalized workout plans.",
      "Membership plans: Basic, Premium, and VIP with different benefits. Check our pricing page!",
      "Facilities: Cardio zone, strength training area, yoga studio, locker rooms, and juice bar."
    ],
    beginner: [
      "Start slow! Focus on form over weight. Learn basic exercises: squats, push-ups, planks, lunges.",
      "Get a trainer for first few sessions to learn proper technique and avoid injuries.",
      "Set realistic goals. Track progress. Stay consistent. Results will come!"
    ],
    injury: [
      "Always warm up before workouts. Use proper form. Don't lift too heavy too soon.",
      "If injured, rest and consult a doctor. Don't push through pain. Recovery is crucial.",
      "Prevent injuries: Stretch regularly, stay hydrated, get enough sleep, and listen to your body."
    ],
    general: [
      "I'm Fitzo AI Assistant, here to help with fitness, health, nutrition, and general questions!",
      "Feel free to ask me anything - from workout tips to general advice. I'm here to assist you!",
      "I can help with fitness guidance, health tips, lifestyle advice, and answer your questions."
    ],
    motivation: [
      "Remember: Progress, not perfection! Every workout counts, no matter how small.",
      "Your only limit is you. Push yourself because no one else is going to do it for you!",
      "Success is the sum of small efforts repeated day in and day out. Keep going!"
    ],
    sleep: [
      "Adults need 7-9 hours of sleep for optimal recovery and muscle growth.",
      "Poor sleep affects workout performance, increases injury risk, and slows muscle recovery.",
      "Sleep tips: Consistent schedule, dark room, avoid screens 1 hour before bed, cool temperature."
    ],
    hydration: [
      "Drink at least 8-10 glasses (2-3 liters) of water daily. More if you exercise heavily.",
      "Dehydration reduces performance by 20-30%. Drink water before, during, and after workouts.",
      "Signs of dehydration: Dark urine, fatigue, dizziness, dry mouth. Stay hydrated!"
    ],
    stress: [
      "Exercise reduces stress hormones and releases endorphins. Even 20 minutes helps!",
      "Stress management: Regular exercise, meditation, deep breathing, adequate sleep, healthy diet.",
      "Chronic stress affects fitness goals. Practice mindfulness, yoga, or talk to someone."
    ],
    lifestyle: [
      "Healthy lifestyle: Regular exercise, balanced diet, good sleep, stress management, social connections.",
      "Small changes matter: Take stairs, walk more, meal prep, limit alcohol, quit smoking.",
      "Balance is key! Enjoy life while maintaining healthy habits. 80/20 rule works great."
    ]
  };

  const getBotResponse = (userMessage) => {
    const msg = userMessage.toLowerCase();
    
    // Greetings
    if (msg.match(/^(hi|hello|hey|salam|assalam|good morning|good evening)/)) {
      return "Hello! How can I help you with your fitness journey today?";
    }
    
    // Gym info
    if (msg.includes('gym') || msg.includes('facility') || msg.includes('membership')) {
      return fitnessKnowledge.gym[Math.floor(Math.random() * fitnessKnowledge.gym.length)];
    }
    
    // Workout related
    if (msg.includes('workout') || msg.includes('exercise') || msg.includes('training')) {
      return fitnessKnowledge.workout[Math.floor(Math.random() * fitnessKnowledge.workout.length)];
    }
    
    // Diet/Nutrition
    if (msg.includes('diet') || msg.includes('food') || msg.includes('eat') || msg.includes('nutrition') || msg.includes('meal')) {
      return fitnessKnowledge.diet[Math.floor(Math.random() * fitnessKnowledge.diet.length)];
    }
    
    // Weight loss/gain
    if (msg.includes('weight') || msg.includes('lose') || msg.includes('gain') || msg.includes('fat')) {
      return fitnessKnowledge.weight[Math.floor(Math.random() * fitnessKnowledge.weight.length)];
    }
    
    // Muscle building
    if (msg.includes('muscle') || msg.includes('bulk') || msg.includes('strength') || msg.includes('protein')) {
      return fitnessKnowledge.muscle[Math.floor(Math.random() * fitnessKnowledge.muscle.length)];
    }
    
    // Cardio
    if (msg.includes('cardio') || msg.includes('running') || msg.includes('run') || msg.includes('endurance')) {
      return fitnessKnowledge.cardio[Math.floor(Math.random() * fitnessKnowledge.cardio.length)];
    }
    
    // Beginner
    if (msg.includes('beginner') || msg.includes('start') || msg.includes('new')) {
      return fitnessKnowledge.beginner[Math.floor(Math.random() * fitnessKnowledge.beginner.length)];
    }
    
    // Injury prevention
    if (msg.includes('injury') || msg.includes('pain') || msg.includes('hurt') || msg.includes('prevent')) {
      return fitnessKnowledge.injury[Math.floor(Math.random() * fitnessKnowledge.injury.length)];
    }
    
    // Motivation
    if (msg.includes('motivat') || msg.includes('inspire') || msg.includes('give up') || msg.includes('tired')) {
      return fitnessKnowledge.motivation[Math.floor(Math.random() * fitnessKnowledge.motivation.length)];
    }
    
    // Sleep
    if (msg.includes('sleep') || msg.includes('rest') || msg.includes('recover')) {
      return fitnessKnowledge.sleep[Math.floor(Math.random() * fitnessKnowledge.sleep.length)];
    }
    
    // Hydration
    if (msg.includes('water') || msg.includes('hydrat') || msg.includes('drink')) {
      return fitnessKnowledge.hydration[Math.floor(Math.random() * fitnessKnowledge.hydration.length)];
    }
    
    // Stress
    if (msg.includes('stress') || msg.includes('anxiety') || msg.includes('mental') || msg.includes('depress')) {
      return fitnessKnowledge.stress[Math.floor(Math.random() * fitnessKnowledge.stress.length)];
    }
    
    // Lifestyle
    if (msg.includes('lifestyle') || msg.includes('habit') || msg.includes('daily') || msg.includes('routine')) {
      return fitnessKnowledge.lifestyle[Math.floor(Math.random() * fitnessKnowledge.lifestyle.length)];
    }
    
    // Contact/Help
    if (msg.includes('contact') || msg.includes('help') || msg.includes('support')) {
      return "You can reach us via our Contact page or call us directly. Our team is here to help!";
    }
    
    // Who are you
    if (msg.includes('who are you') || msg.includes('what are you') || msg.includes('about you')) {
      return fitnessKnowledge.general[Math.floor(Math.random() * fitnessKnowledge.general.length)];
    }
    
    // Thanks
    if (msg.includes('thank') || msg.includes('thanks')) {
      return "You're welcome! Feel free to ask me anything else. I'm here to help!";
    }
    
    // Default response
    return "I can help you with: Workouts, Diet & Nutrition, Weight Loss/Gain, Muscle Building, Cardio, Sleep, Hydration, Stress Management, Motivation, Lifestyle Tips, and more! What would you like to know?";
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = { text: input, sender: 'user' };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const botResponse = { text: getBotResponse(input), sender: 'bot' };
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1000);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') handleSend();
  };

  return (
    <>
      {/* Chatbot Toggle Button */}
      <button 
        className={`chatbot-toggle ${isOpen ? 'hidden' : ''}`}
        onClick={() => setIsOpen(true)}
        aria-label="Open chatbot"
      >
        <MessageCircle size={28} strokeWidth={2.5} />
      </button>

      {/* Chatbot Window */}
      {isOpen && (
        <div className="chatbot-container">
          {/* Header */}
          <div className="chatbot-header">
            <div className="chatbot-header-content">
              <div className="chatbot-avatar">
                <Dumbbell size={28} strokeWidth={2.5} />
              </div>
              <div>
                <h3>Fitzo AI Assistant</h3>
                <p>Online</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="chatbot-close">
              <X size={20} />
            </button>
          </div>

          {/* Messages */}
          <div className="chatbot-messages">
            {messages.map((msg, idx) => (
              <div key={idx} className={`message ${msg.sender}`}>
                <div className="message-content">{msg.text}</div>
              </div>
            ))}
            {isTyping && (
              <div className="message bot">
                <div className="message-content typing">
                  <span></span><span></span><span></span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="chatbot-input">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask me anything about fitness..."
            />
            <button onClick={handleSend} disabled={!input.trim()}>
              <Send size={20} />
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default FitnessChatbot;
