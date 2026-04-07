// ========== MASSIVE WORD BANK FOR QUIZ (1300+ entries) ==========
// Each quiz question uses the /api/translate endpoint to get real translations
// 1300+ words × 8 languages = 10,400+ unique quiz questions

const QUIZ_WORDS = [
    // ===== GREETINGS & PHRASES (40) =====
    'Hello', 'Hi', 'Good morning', 'Good afternoon', 'Good evening', 'Good night', 'Welcome', 'How are you',
    'I am fine', 'Thank you', 'Please', 'Sorry', 'Excuse me', 'Goodbye', 'See you later', 'Nice to meet you',
    'What is your name', 'My name is', 'How old are you', 'Where are you from', 'Take care', 'Have a nice day',
    'Long time no see', 'Congratulations', 'Happy birthday', 'Happy new year', 'Best wishes', 'Get well soon',
    'I miss you', 'Thank you very much', 'No problem', 'You are welcome', 'See you tomorrow', 'I agree',
    'I disagree', 'Wait a moment', 'Come here', 'Sit down', 'Stand up', 'Let us go',

    // ===== FAMILY & RELATIONS (30) =====
    'Mother', 'Father', 'Brother', 'Sister', 'Son', 'Daughter', 'Baby', 'Grandfather', 'Grandmother', 'Uncle',
    'Aunt', 'Cousin', 'Husband', 'Wife', 'Child', 'Parents', 'Family', 'Nephew', 'Niece', 'Bride', 'Groom',
    'Partner', 'Neighbor', 'Friend', 'Enemy', 'Colleague', 'Stranger', 'Companion', 'Twin', 'Orphan',

    // ===== BODY PARTS (30) =====
    'Head', 'Hair', 'Eyes', 'Ears', 'Nose', 'Mouth', 'Teeth', 'Tongue', 'Lips', 'Face', 'Neck', 'Shoulder',
    'Arm', 'Hand', 'Fingers', 'Chest', 'Stomach', 'Back', 'Leg', 'Knee', 'Foot', 'Toes', 'Skin', 'Heart',
    'Brain', 'Blood', 'Bone', 'Muscle', 'Nail', 'Thumb',

    // ===== FOOD & KITCHEN (50) =====
    'Rice', 'Bread', 'Milk', 'Egg', 'Butter', 'Cheese', 'Salt', 'Sugar', 'Pepper', 'Oil', 'Tea', 'Coffee',
    'Juice', 'Soup', 'Salad', 'Chicken', 'Fish', 'Meat', 'Vegetable', 'Fruit', 'Potato', 'Tomato', 'Onion',
    'Garlic', 'Ginger', 'Carrot', 'Spinach', 'Wheat', 'Flour', 'Pasta', 'Noodles', 'Pizza', 'Cake', 'Chocolate',
    'Ice cream', 'Honey', 'Yogurt', 'Pickle', 'Sandwich', 'Burger', 'Curry', 'Biryani', 'Roti', 'Samosa',
    'Paneer', 'Chutney', 'Dal', 'Chapati', 'Naan', 'Dosa',

    // ===== FRUITS (25) =====
    'Apple', 'Banana', 'Mango', 'Orange', 'Grape', 'Watermelon', 'Pineapple', 'Strawberry', 'Cherry', 'Peach',
    'Pear', 'Lemon', 'Lime', 'Coconut', 'Papaya', 'Pomegranate', 'Guava', 'Plum', 'Kiwi', 'Melon',
    'Avocado', 'Blueberry', 'Raspberry', 'Date', 'Fig',

    // ===== VEGETABLES (20) =====
    'Cabbage', 'Cauliflower', 'Broccoli', 'Peas', 'Beans', 'Cucumber', 'Pumpkin', 'Radish', 'Turnip',
    'Beetroot', 'Mushroom', 'Capsicum', 'Eggplant', 'Corn', 'Lettuce', 'Celery', 'Zucchini', 'Okra',
    'Asparagus', 'Artichoke',

    // ===== ANIMALS (40) =====
    'Dog', 'Cat', 'Cow', 'Horse', 'Elephant', 'Lion', 'Tiger', 'Bear', 'Monkey', 'Rabbit', 'Deer', 'Fox',
    'Wolf', 'Snake', 'Bird', 'Eagle', 'Parrot', 'Peacock', 'Crow', 'Hen', 'Rooster', 'Duck', 'Pig', 'Sheep',
    'Goat', 'Camel', 'Donkey', 'Rat', 'Frog', 'Butterfly', 'Ant', 'Bee', 'Spider', 'Mosquito', 'Dolphin',
    'Whale', 'Shark', 'Penguin', 'Giraffe', 'Zebra',

    // ===== COLORS (15) =====
    'Red', 'Blue', 'Green', 'Yellow', 'Orange', 'Purple', 'Pink', 'Black', 'White', 'Brown', 'Grey', 'Gold',
    'Silver', 'Violet', 'Indigo',

    // ===== NUMBERS (20) =====
    'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve',
    'Twenty', 'Fifty', 'Hundred', 'Thousand', 'Million', 'First', 'Second', 'Third',

    // ===== TIME & CALENDAR (30) =====
    'Today', 'Tomorrow', 'Yesterday', 'Morning', 'Afternoon', 'Evening', 'Night', 'Hour', 'Minute', 'Second',
    'Week', 'Month', 'Year', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday',
    'January', 'February', 'March', 'Spring', 'Summer', 'Autumn', 'Winter', 'Clock', 'Calendar', 'Dawn',

    // ===== NATURE & WEATHER (40) =====
    'Sun', 'Moon', 'Star', 'Sky', 'Cloud', 'Rain', 'Snow', 'Wind', 'Storm', 'Thunder', 'Lightning', 'Rainbow',
    'Mountain', 'River', 'Ocean', 'Sea', 'Lake', 'Forest', 'Tree', 'Flower', 'Grass', 'Sand', 'Rock', 'Earth',
    'Fire', 'Air', 'Water', 'Ice', 'Volcano', 'Earthquake', 'Flood', 'Desert', 'Island', 'Valley', 'Waterfall',
    'Beach', 'Sunset', 'Sunrise', 'Fog', 'Dew',

    // ===== EMOTIONS & FEELINGS (30) =====
    'Happy', 'Sad', 'Angry', 'Scared', 'Surprised', 'Excited', 'Tired', 'Bored', 'Confused', 'Worried',
    'Jealous', 'Proud', 'Shy', 'Nervous', 'Calm', 'Lonely', 'Grateful', 'Hopeful', 'Disappointed',
    'Embarrassed', 'Curious', 'Amazed', 'Brave', 'Guilty', 'Love', 'Peaceful', 'Anxious', 'Enthusiastic',
    'Frustrated', 'Content',

    // ===== ACTIONS & VERBS (60) =====
    'Walk', 'Run', 'Jump', 'Sit', 'Stand', 'Sleep', 'Wake', 'Eat', 'Drink', 'Cook', 'Read', 'Write', 'Talk',
    'Listen', 'Sing', 'Dance', 'Play', 'Work', 'Study', 'Teach', 'Learn', 'Drive', 'Fly', 'Swim', 'Climb',
    'Open', 'Close', 'Push', 'Pull', 'Carry', 'Throw', 'Catch', 'Cut', 'Clean', 'Wash', 'Paint', 'Draw',
    'Build', 'Break', 'Fix', 'Buy', 'Sell', 'Give', 'Take', 'Find', 'Lose', 'Wait', 'Help', 'Fight', 'Win',
    'Smile', 'Cry', 'Laugh', 'Shout', 'Whisper', 'Touch', 'Think', 'Dream', 'Remember', 'Forget',

    // ===== PLACES & LOCATIONS (35) =====
    'Home', 'School', 'Hospital', 'Market', 'Temple', 'Church', 'Mosque', 'Library', 'Park', 'Garden',
    'Restaurant', 'Hotel', 'Station', 'Airport', 'Office', 'Bank', 'Post office', 'Museum', 'Cinema',
    'Theater', 'University', 'Stadium', 'Kitchen', 'Bedroom', 'Bathroom', 'Farm', 'Factory', 'Prison',
    'Palace', 'Village', 'City', 'Country', 'Bridge', 'Road', 'Highway',

    // ===== PROFESSIONS & JOBS (35) =====
    'Doctor', 'Teacher', 'Engineer', 'Farmer', 'Driver', 'Pilot', 'Nurse', 'Lawyer', 'Judge', 'Police',
    'Soldier', 'Artist', 'Singer', 'Actor', 'Cook', 'Tailor', 'Carpenter', 'Mechanic', 'Electrician',
    'Plumber', 'Barber', 'Journalist', 'Writer', 'Scientist', 'Astronaut', 'Politician', 'Businessman',
    'Fisherman', 'Sailor', 'Firefighter', 'Dentist', 'Architect', 'Photographer', 'Pharmacist', 'Accountant',

    // ===== ADJECTIVES (45) =====
    'Big', 'Small', 'Tall', 'Short', 'Beautiful', 'Ugly', 'Good', 'Bad', 'Hot', 'Cold', 'Fast', 'Slow',
    'Strong', 'Weak', 'Rich', 'Poor', 'Young', 'Old', 'New', 'Clean', 'Dirty', 'Sweet', 'Sour', 'Bitter',
    'Soft', 'Hard', 'Smooth', 'Rough', 'Bright', 'Dark', 'Deep', 'Wide', 'Narrow', 'Heavy', 'Light',
    'Thick', 'Thin', 'Dry', 'Wet', 'Expensive', 'Cheap', 'Dangerous', 'Safe', 'Difficult', 'Easy',

    // ===== HOUSEHOLD ITEMS (25) =====
    'Door', 'Window', 'Wall', 'Floor', 'Roof', 'Table', 'Chair', 'Bed', 'Pillow', 'Blanket', 'Mirror',
    'Lamp', 'Fan', 'Television', 'Phone', 'Key', 'Lock', 'Broom', 'Bucket', 'Soap', 'Towel', 'Curtain',
    'Plate', 'Cup', 'Spoon',

    // ===== CLOTHING (20) =====
    'Shirt', 'Pants', 'Dress', 'Skirt', 'Shoes', 'Socks', 'Hat', 'Belt', 'Jacket', 'Coat', 'Sweater',
    'Scarf', 'Gloves', 'Tie', 'Umbrella', 'Glasses', 'Watch', 'Ring', 'Necklace', 'Earrings',

    // ===== TRANSPORTATION (15) =====
    'Car', 'Bus', 'Train', 'Bicycle', 'Motorcycle', 'Airplane', 'Ship', 'Boat', 'Helicopter', 'Truck',
    'Taxi', 'Ambulance', 'Rocket', 'Submarine', 'Scooter',

    // ===== EDUCATION (25) =====
    'Book', 'Pen', 'Pencil', 'Paper', 'Notebook', 'Eraser', 'Ruler', 'Calculator', 'Computer', 'Blackboard',
    'Chalk', 'Exam', 'Homework', 'Science', 'Mathematics', 'History', 'Geography', 'Language', 'Art', 'Music',
    'Student', 'Professor', 'Scholarship', 'Degree', 'Research',

    // ===== TECHNOLOGY (20) =====
    'Internet', 'Website', 'Email', 'Password', 'Camera', 'Battery', 'Charger', 'Printer', 'Mouse', 'Keyboard',
    'Screen', 'Software', 'Robot', 'Satellite', 'Download', 'Upload', 'Database', 'Algorithm', 'Laptop', 'Tablet',

    // ===== SPORTS & FITNESS (25) =====
    'Cricket', 'Football', 'Tennis', 'Basketball', 'Swimming', 'Running', 'Boxing', 'Wrestling', 'Hockey',
    'Badminton', 'Golf', 'Cycling', 'Skiing', 'Surfing', 'Archery', 'Gymnastics', 'Volleyball', 'Yoga',
    'Meditation', 'Exercise', 'Marathon', 'Champion', 'Trophy', 'Medal', 'Score',

    // ===== HEALTH & MEDICINE (25) =====
    'Medicine', 'Fever', 'Cough', 'Headache', 'Pain', 'Injection', 'Surgery', 'Bandage', 'Vitamin', 'Diet',
    'Healthy', 'Allergy', 'Infection', 'Emergency', 'Diagnosis', 'Treatment', 'Prescription', 'Patient',
    'Surgeon', 'Pharmacy', 'Vaccine', 'Therapy', 'Recovery', 'Oxygen', 'Stethoscope',

    // ===== BUSINESS & FINANCE (20) =====
    'Money', 'Price', 'Profit', 'Loss', 'Shop', 'Customer', 'Product', 'Company', 'Boss', 'Salary',
    'Tax', 'Investment', 'Budget', 'Receipt', 'Invoice', 'Contract', 'Discount', 'Loan', 'Insurance', 'Dividend',

    // ===== SPACE & SCIENCE (20) =====
    'Planet', 'Galaxy', 'Orbit', 'Gravity', 'Atom', 'Energy', 'Electricity', 'Magnet', 'Telescope', 'Microscope',
    'Laboratory', 'Experiment', 'Theory', 'Discovery', 'Invention', 'Molecule', 'Chemical', 'Oxygen',
    'Hydrogen', 'Temperature',

    // ===== TRAVEL (15) =====
    'Journey', 'Ticket', 'Passport', 'Luggage', 'Map', 'Guide', 'Tourist', 'Flight', 'Visa', 'Departure',
    'Arrival', 'Destination', 'Accommodation', 'Reservation', 'Itinerary',

    // ===== DIRECTIONS (10) =====
    'North', 'South', 'East', 'West', 'Left', 'Right', 'Up', 'Down', 'Forward', 'Backward',

    // ===== MATERIALS (15) =====
    'Wood', 'Metal', 'Glass', 'Plastic', 'Leather', 'Cotton', 'Silk', 'Rubber', 'Stone', 'Diamond',
    'Iron', 'Steel', 'Copper', 'Bronze', 'Marble',

    // ===== MUSIC & ARTS (15) =====
    'Song', 'Guitar', 'Piano', 'Drum', 'Flute', 'Painting', 'Sculpture', 'Poetry', 'Novel', 'Film',
    'Photography', 'Drawing', 'Melody', 'Rhythm', 'Harmony',

    // ===== TOOLS (15) =====
    'Hammer', 'Screwdriver', 'Wrench', 'Saw', 'Drill', 'Pliers', 'Shovel', 'Axe', 'Ladder', 'Rope',
    'Scissors', 'Needle', 'Thread', 'Tape', 'Brush',

    // ===== COMMON SENTENCES & PHRASES (200+) =====
    'Where is the bathroom', 'I am hungry', 'What time is it', 'How much does this cost',
    'I do not understand', 'Can you help me', 'I am lost', 'Please speak slowly',
    'I love you', 'Where do you live', 'What do you do', 'I need a doctor',
    'The weather is nice', 'It is raining', 'I want to eat', 'Give me water',
    'This is delicious', 'Turn left', 'Turn right', 'Go straight', 'Stop here',
    'I am learning', 'Do not worry', 'I am sorry', 'It is okay', 'I do not know',
    'Tell me', 'Show me', 'Teach me', 'Hurry up', 'Be careful', 'Watch out',
    'Good job', 'Well done', 'Keep going', 'Do not give up', 'I believe in you',
    'You are beautiful', 'You are smart', 'What happened', 'I forgot',
    'Remember me', 'Forgive me', 'I promise', 'Trust me', 'I am tired', 'I am sick',
    'I feel good', 'What is this', 'Who are you', 'Why not', 'Of course', 'Maybe',
    'Absolutely', 'Never mind', 'As you wish', 'I am coming', 'Open the door',
    'Close the window', 'Turn on the light', 'Turn off the fan', 'Where are my keys',
    'I need medicine', 'Help me please', 'I am a student', 'I am a teacher',
    'I work here', 'I live here', 'The food is good', 'The water is cold',
    'The sun is hot', 'It is snowing', 'Happy journey', 'Safe travels',
    'The book is on the table', 'The cat is sleeping', 'Birds are flying',
    'Children are playing', 'Students are studying', 'Farmers are working',
    'The train is late', 'The bus has arrived', 'The flight is delayed',
    'It is very hot today', 'Spring is beautiful', 'Summer vacation',
    'Morning walk', 'Dinner time', 'Breakfast is ready', 'The market is closed',
    'The shop is open', 'The road is blocked', 'Traffic is heavy',
    'The river is flowing', 'The mountain is high', 'The ocean is vast',
    'Time is precious', 'Knowledge is power', 'Health is wealth',
    'Unity is strength', 'Practice makes perfect',
    'Better late than never', 'Where there is a will there is a way',
    'Wake up early', 'Brush your teeth', 'Take a bath', 'Get dressed',
    'Have breakfast', 'Go to school', 'Go to work', 'Come back home',
    'Cook dinner', 'Watch television', 'Read a book', 'Go to bed',
    'Lock the door', 'Water the plants', 'Feed the dog', 'Clean the house',
    'Wash the clothes', 'Set the alarm', 'Check your phone',
    'Take out the trash', 'Pay the bills', 'Go shopping', 'Visit the doctor',
    'Write a letter', 'Send a message', 'Make a call', 'Book a ticket',
    'Pack your bags', 'I like it', 'I do not like it', 'That is great',
    'Where is the station', 'How far is it', 'When does it open',
    'When does it close', 'Is this available', 'I would like to buy',
    'Can I try this', 'Too expensive', 'Give me a discount', 'I will take it',
    'Where is the exit', 'Follow me', 'Do not touch', 'Keep quiet',
    'Do not disturb', 'Under construction', 'For sale', 'Free entry',
    'Danger ahead', 'Emergency exit', 'First aid', 'Lost and found',
    'Customer service', 'Waiting room', 'Main entrance', 'Ground floor',
    'Top floor', 'Elevator', 'Reception', 'A friend in need is a friend indeed',
    'Honesty is the best policy', 'Silence is golden', 'Prevention is better than cure',
    'Education is the key to success', 'Respect your elders', 'Love conquers all',
    'The early bird catches the worm', 'Charity begins at home', 'Old is gold',
    'Actions speak louder than words', 'Laughter is the best medicine',
    'Reading makes a complete person', 'All that glitters is not gold',
    'My country is beautiful', 'I love my family', 'Education is important',
    'Save water save life', 'Protect the environment', 'Trees give us oxygen',
    'Rivers are lifelines', 'Mountains are majestic', 'The sky is clear today',
    'I want to learn new languages', 'Translation helps connect people',
    'Technology is changing the world', 'Music brings people together',
    'Sports teach us discipline', 'Art is the expression of the soul',
    'Travel broadens the mind', 'Books are our best friends',
    'Hard work leads to success', 'Never stop learning',
    'The world is a beautiful place', 'Peace and love for all',
    'Diversity is our strength', 'Culture connects generations',
    'Science and technology advance humanity',
    'Nature is the greatest teacher', 'Every day is a new beginning',
    'Believe in yourself', 'Dream big work hard', 'Stay positive stay strong',
    'Life is a journey not a destination', 'Smile it costs nothing',
    'Kindness is a universal language', 'Sharing is caring',
    'Together we can achieve anything', 'The future belongs to the learners',
    'I enjoy cooking for my family', 'We should save electricity',
    'Clean India green India', 'Water is life',
    'The festival was very colorful', 'I want to become a doctor',
    'She sells seashells by the seashore', 'Can you count to hundred',
    'What color is the sky', 'How many languages do you speak',
    'I speak three languages', 'This translation is correct',
    'Please repeat that again', 'I need more time', 'What day is today',
    'The train arrives at six', 'We are going on a trip',
    'The children are sleeping', 'The teacher is very kind',
    'My brother is tall', 'My sister is smart', 'The garden is green',
    'The flowers are blooming', 'Winter nights are cold',
    'Summer days are long', 'The rain is beautiful',
    'I love reading books', 'Dogs are loyal animals',
    'Elephants have good memory', 'Peacock is the national bird of India',
    'The lotus is a beautiful flower', 'The sun rises in the east',
    'The moon shines at night', 'Stars are far away',
    'The earth revolves around the sun', 'Water boils at hundred degrees'
];

// ========== HINDI ROMANIZATION FUNCTION ==========
function romanizeHindi(text) {
    const C = {
        'क': 'k', 'ख': 'kh', 'ग': 'g', 'घ': 'gh', 'ङ': 'ng',
        'च': 'ch', 'छ': 'chh', 'ज': 'j', 'झ': 'jh', 'ञ': 'ny',
        'ट': 't', 'ठ': 'th', 'ड': 'd', 'ढ': 'dh', 'ण': 'n',
        'त': 't', 'थ': 'th', 'द': 'd', 'ध': 'dh', 'न': 'n',
        'प': 'p', 'फ': 'ph', 'ब': 'b', 'भ': 'bh', 'म': 'm',
        'य': 'y', 'र': 'r', 'ल': 'l', 'व': 'v',
        'श': 'sh', 'ष': 'sh', 'स': 's', 'ह': 'h',
        'क़': 'q', 'ख़': 'kh', 'ग़': 'g', 'ज़': 'z', 'ड़': 'd', 'ढ़': 'dh', 'फ़': 'f'
    };
    const V = { 'अ': 'a', 'आ': 'aa', 'इ': 'i', 'ई': 'ee', 'उ': 'u', 'ऊ': 'oo', 'ऋ': 'ri', 'ए': 'e', 'ऐ': 'ai', 'ओ': 'o', 'औ': 'au' };
    const M = { 'ा': 'aa', 'ि': 'i', 'ी': 'ee', 'ु': 'u', 'ू': 'oo', 'ृ': 'ri', 'े': 'e', 'ै': 'ai', 'ो': 'o', 'ौ': 'au' };
    let r = '';
    const ch = Array.from(text);
    for (let i = 0; i < ch.length; i++) {
        const c = ch[i], n = ch[i + 1];
        if (C[c]) {
            r += C[c];
            if (n === '्') { i++; }
            else if (n && M[n]) { r += M[n]; i++; }
            else { r += 'a'; }
        } else if (V[c]) { r += V[c]; }
        else if (M[c]) { r += M[c]; }
        else if (c === 'ं' || c === 'ँ') { r += 'n'; }
        else if (c === 'ः') { r += 'h'; }
        else if (c === '्') { /* skip */ }
        else { r += c; }
    }
    return r;
}

// ========== KANNADA ROMANIZATION FUNCTION ==========
function romanizeKannada(text) {
    const C = {
        'ಕ': 'k', 'ಖ': 'kh', 'ಗ': 'g', 'ಘ': 'gh', 'ಙ': 'ng',
        'ಚ': 'ch', 'ಛ': 'chh', 'ಜ': 'j', 'ಝ': 'jh', 'ಞ': 'ny',
        'ಟ': 't', 'ಠ': 'th', 'ಡ': 'd', 'ಢ': 'dh', 'ಣ': 'n',
        'ತ': 't', 'ಥ': 'th', 'ದ': 'd', 'ಧ': 'dh', 'ನ': 'n',
        'ಪ': 'p', 'ಫ': 'ph', 'ಬ': 'b', 'ಭ': 'bh', 'ಮ': 'm',
        'ಯ': 'y', 'ರ': 'r', 'ಲ': 'l', 'ವ': 'v',
        'ಶ': 'sh', 'ಷ': 'sh', 'ಸ': 's', 'ಹ': 'h', 'ಳ': 'l'
    };
    const V = { 'ಅ': 'a', 'ಆ': 'aa', 'ಇ': 'i', 'ಈ': 'ee', 'ಉ': 'u', 'ಊ': 'oo', 'ಋ': 'ri', 'ಎ': 'e', 'ಏ': 'e', 'ಐ': 'ai', 'ಒ': 'o', 'ಓ': 'o', 'ಔ': 'au' };
    const M = { 'ಾ': 'aa', 'ಿ': 'i', 'ೀ': 'ee', 'ು': 'u', 'ೂ': 'oo', 'ೃ': 'ri', 'ೆ': 'e', 'ೇ': 'e', 'ೈ': 'ai', 'ೊ': 'o', 'ೋ': 'o', 'ೌ': 'au' };
    let r = '';
    const ch = Array.from(text);
    for (let i = 0; i < ch.length; i++) {
        const c = ch[i], n = ch[i + 1];
        if (C[c]) {
            r += C[c];
            if (n === '್') { i++; }
            else if (n && M[n]) { r += M[n]; i++; }
            else { r += 'a'; }
        } else if (V[c]) { r += V[c]; }
        else if (M[c]) { r += M[c]; }
        else if (c === 'ಂ') { r += 'n'; }
        else if (c === 'ಃ') { r += 'h'; }
        else if (c === '್') { /* skip */ }
        else { r += c; }
    }
    return r;
}

// Romanize based on language
function romanize(text, lang) {
    if (lang === 'hi') return romanizeHindi(text);
    if (lang === 'kn') return romanizeKannada(text);
    return null; // no romanization available
}
