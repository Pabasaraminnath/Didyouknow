const questions = [
    // SCIENCE — EASY
    {category:"Science",difficulty:"easy",question:"Which planet is called the Red Planet?",answers:["Venus","Mars","Jupiter","Mercury"],correct:"Mars",explanation:"Iron oxide gives Mars its reddish appearance."},
    {category:"Science",difficulty:"easy",question:"What gas do plants absorb?",answers:["Oxygen","Nitrogen","Carbon dioxide","Hydrogen"],correct:"Carbon dioxide",explanation:"Plants use carbon dioxide during photosynthesis."},
    {category:"Science",difficulty:"easy",question:"What is the center of an atom called?",answers:["Electron","Nucleus","Proton","Shell"],correct:"Nucleus",explanation:"The nucleus contains protons and neutrons."},
    {category:"Science",difficulty:"easy",question:"Which organ pumps blood?",answers:["Lungs","Brain","Heart","Kidney"],correct:"Heart",explanation:"The heart circulates blood throughout the body."},
    {category:"Science",difficulty:"easy",question:"What is H2O commonly known as?",answers:["Salt","Water","Oxygen","Hydrogen"],correct:"Water",explanation:"A water molecule contains two hydrogen atoms and one oxygen atom."},
    {category:"Science",difficulty:"easy",question:"What force pulls objects toward Earth?",answers:["Friction","Gravity","Magnetism","Electricity"],correct:"Gravity",explanation:"Gravity attracts objects with mass."},
    {category:"Science",difficulty:"easy",question:"Which star is closest to Earth?",answers:["Sirius","Polaris","The Sun","Vega"],correct:"The Sun",explanation:"The Sun is our nearest star."},
    {category:"Science",difficulty:"easy",question:"What is the boiling point of water at sea level?",answers:["50°C","75°C","100°C","150°C"],correct:"100°C",explanation:"Pure water boils at approximately 100°C at standard atmospheric pressure."},
    {category:"Science",difficulty:"easy",question:"Which part of a plant absorbs water?",answers:["Flower","Roots","Leaves","Fruit"],correct:"Roots",explanation:"Roots absorb water and minerals from the soil."},
    {category:"Science",difficulty:"easy",question:"Which vitamin can the body produce with sunlight exposure?",answers:["Vitamin A","Vitamin B12","Vitamin C","Vitamin D"],correct:"Vitamin D",explanation:"Sunlight helps the skin produce vitamin D."},

    // SCIENCE — MEDIUM
    {category:"Science",difficulty:"medium",question:"What is the chemical symbol for sodium?",answers:["S","Na","So","N"],correct:"Na",explanation:"Na comes from the Latin name natrium."},
    {category:"Science",difficulty:"medium",question:"Which blood cells help fight infections?",answers:["Red blood cells","White blood cells","Platelets","Plasma"],correct:"White blood cells",explanation:"White blood cells are part of the immune system."},
    {category:"Science",difficulty:"medium",question:"What is the SI unit of force?",answers:["Joule","Watt","Newton","Pascal"],correct:"Newton",explanation:"Force is measured in newtons."},
    {category:"Science",difficulty:"medium",question:"Which particle has a negative electric charge?",answers:["Proton","Neutron","Electron","Photon"],correct:"Electron",explanation:"Electrons carry a negative charge."},
    {category:"Science",difficulty:"medium",question:"What is the process of liquid changing into gas called?",answers:["Condensation","Evaporation","Freezing","Melting"],correct:"Evaporation",explanation:"Evaporation occurs when particles escape from a liquid surface."},
    {category:"Science",difficulty:"medium",question:"Which organelle is known as the powerhouse of the cell?",answers:["Nucleus","Ribosome","Mitochondrion","Vacuole"],correct:"Mitochondrion",explanation:"Mitochondria produce much of a cell's usable energy."},
    {category:"Science",difficulty:"medium",question:"What is the approximate speed of light in a vacuum?",answers:["30,000 km/s","150,000 km/s","300,000 km/s","600,000 km/s"],correct:"300,000 km/s",explanation:"Light travels at approximately 299,792 kilometres per second."},
    {category:"Science",difficulty:"medium",question:"Which gas makes up most of Earth's atmosphere?",answers:["Oxygen","Nitrogen","Carbon dioxide","Argon"],correct:"Nitrogen",explanation:"Nitrogen makes up about 78% of Earth's atmosphere."},
    {category:"Science",difficulty:"medium",question:"What is the pH of pure water at 25°C?",answers:["3","5","7","10"],correct:"7",explanation:"Pure water is neutral at approximately pH 7."},
    {category:"Science",difficulty:"medium",question:"Which type of wave can travel through a vacuum?",answers:["Sound","Water","Light","Seismic"],correct:"Light",explanation:"Electromagnetic waves can travel through empty space."},

    // SCIENCE — HARD
    {category:"Science",difficulty:"hard",question:"What is the SI unit of electric capacitance?",answers:["Ohm","Farad","Tesla","Weber"],correct:"Farad",explanation:"Capacitance is measured in farads."},
    {category:"Science",difficulty:"hard",question:"Which scientist formulated the uncertainty principle?",answers:["Newton","Bohr","Heisenberg","Faraday"],correct:"Heisenberg",explanation:"Werner Heisenberg introduced the uncertainty principle."},
    {category:"Science",difficulty:"hard",question:"What is the approximate value of Avogadro's constant?",answers:["6.022 × 10²³","3.14 × 10⁸","9.81 × 10²","1.602 × 10⁻¹⁹"],correct:"6.022 × 10²³",explanation:"It represents the number of specified particles in one mole."},
    {category:"Science",difficulty:"hard",question:"Which fundamental interaction is carried by photons?",answers:["Strong","Weak","Electromagnetic","Gravitational"],correct:"Electromagnetic",explanation:"Photons are the force carriers of electromagnetism."},
    {category:"Science",difficulty:"hard",question:"What is the oxidation state of oxygen in most compounds?",answers:["+2","-2","+1","0"],correct:"-2",explanation:"Oxygen usually has an oxidation state of -2, with exceptions."},
    {category:"Science",difficulty:"hard",question:"Which law states that entropy of an isolated system does not decrease?",answers:["First law","Second law","Third law","Hooke's law"],correct:"Second law",explanation:"The second law of thermodynamics describes the direction of spontaneous processes."},
    {category:"Science",difficulty:"hard",question:"What is the SI unit of magnetic flux?",answers:["Tesla","Weber","Henry","Ampere"],correct:"Weber",explanation:"Magnetic flux is measured in webers."},
    {category:"Science",difficulty:"hard",question:"Which enzyme unwinds DNA during replication?",answers:["Ligase","Helicase","Amylase","Lipase"],correct:"Helicase",explanation:"Helicase separates the DNA strands."},
    {category:"Science",difficulty:"hard",question:"What is the approximate escape velocity from Earth's surface?",answers:["3.2 km/s","7.9 km/s","11.2 km/s","25 km/s"],correct:"11.2 km/s",explanation:"This is the approximate speed needed to escape Earth's gravitational field without further propulsion."},
    {category:"Science",difficulty:"hard",question:"Which phenomenon explains the bending of light around massive objects?",answers:["Diffraction","Gravitational lensing","Refraction","Polarization"],correct:"Gravitational lensing",explanation:"Mass curves spacetime, changing the path of light."},

    // GEOGRAPHY — EASY
    {category:"Geography",difficulty:"easy",question:"What is the largest ocean?",answers:["Atlantic","Indian","Pacific","Arctic"],correct:"Pacific",explanation:"The Pacific is Earth's largest ocean."},
    {category:"Geography",difficulty:"easy",question:"What is the capital of Japan?",answers:["Seoul","Tokyo","Beijing","Bangkok"],correct:"Tokyo",explanation:"Tokyo is Japan's capital."},
    {category:"Geography",difficulty:"easy",question:"Which continent is Egypt in?",answers:["Asia","Europe","Africa","South America"],correct:"Africa",explanation:"Most of Egypt is located in northeastern Africa."},
    {category:"Geography",difficulty:"easy",question:"Which country is shaped like a boot?",answers:["Spain","Italy","Greece","Portugal"],correct:"Italy",explanation:"Italy's peninsula resembles a boot."},
    {category:"Geography",difficulty:"easy",question:"What is the capital of France?",answers:["Rome","Madrid","Paris","Berlin"],correct:"Paris",explanation:"Paris is France's capital."},
    {category:"Geography",difficulty:"easy",question:"Which is the largest continent?",answers:["Africa","Asia","Europe","Antarctica"],correct:"Asia",explanation:"Asia is the largest continent by area."},
    {category:"Geography",difficulty:"easy",question:"Which country is famous for the pyramids of Giza?",answers:["Mexico","Egypt","India","Peru"],correct:"Egypt",explanation:"The pyramids of Giza are in Egypt."},
    {category:"Geography",difficulty:"easy",question:"Which ocean lies between Africa and Australia?",answers:["Pacific","Atlantic","Indian","Arctic"],correct:"Indian",explanation:"The Indian Ocean separates Africa and Australia."},
    {category:"Geography",difficulty:"easy",question:"What is the capital of Sri Lanka?",answers:["Kandy","Galle","Sri Jayawardenepura Kotte","Jaffna"],correct:"Sri Jayawardenepura Kotte",explanation:"Sri Jayawardenepura Kotte is Sri Lanka's legislative capital."},
    {category:"Geography",difficulty:"easy",question:"Which country has the city of Rio de Janeiro?",answers:["Argentina","Brazil","Chile","Colombia"],correct:"Brazil",explanation:"Rio de Janeiro is a major Brazilian city."},

    // GEOGRAPHY — MEDIUM
    {category:"Geography",difficulty:"medium",question:"Which river flows through Egypt?",answers:["Amazon","Nile","Danube","Yangtze"],correct:"Nile",explanation:"The Nile flows north through Egypt."},
    {category:"Geography",difficulty:"medium",question:"Which mountain range separates Europe and Asia in a commonly used boundary?",answers:["Alps","Andes","Ural Mountains","Himalayas"],correct:"Ural Mountains",explanation:"The Urals form part of the conventional Europe-Asia boundary."},
    {category:"Geography",difficulty:"medium",question:"Which country has the most natural lakes?",answers:["Russia","Canada","Brazil","China"],correct:"Canada",explanation:"Canada has more lakes than any other country."},
    {category:"Geography",difficulty:"medium",question:"What is the world's largest hot desert?",answers:["Gobi","Sahara","Kalahari","Arabian"],correct:"Sahara",explanation:"The Sahara is the largest hot desert."},
    {category:"Geography",difficulty:"medium",question:"Which strait separates Spain and Morocco?",answers:["Bering Strait","Strait of Gibraltar","Bosporus","Malacca Strait"],correct:"Strait of Gibraltar",explanation:"It connects the Atlantic Ocean with the Mediterranean Sea."},
    {category:"Geography",difficulty:"medium",question:"Which country contains the region of Transylvania?",answers:["Hungary","Romania","Bulgaria","Poland"],correct:"Romania",explanation:"Transylvania is a historical region of Romania."},
    {category:"Geography",difficulty:"medium",question:"Which is the smallest independent country by area?",answers:["Monaco","Vatican City","San Marino","Liechtenstein"],correct:"Vatican City",explanation:"Vatican City is the world's smallest sovereign state by area."},
    {category:"Geography",difficulty:"medium",question:"Which African country was formerly known as Abyssinia?",answers:["Ethiopia","Kenya","Ghana","Sudan"],correct:"Ethiopia",explanation:"Abyssinia was a historical name for Ethiopia."},
    {category:"Geography",difficulty:"medium",question:"Which lake is the deepest in the world?",answers:["Lake Superior","Lake Victoria","Lake Baikal","Lake Tanganyika"],correct:"Lake Baikal",explanation:"Lake Baikal in Russia is the deepest freshwater lake."},
    {category:"Geography",difficulty:"medium",question:"Which country has the longest coastline?",answers:["Australia","Canada","Indonesia","Russia"],correct:"Canada",explanation:"Canada has the world's longest coastline."},

    // GEOGRAPHY — HARD
    {category:"Geography",difficulty:"hard",question:"Which country is completely surrounded by South Africa?",answers:["Lesotho","Eswatini","Botswana","Namibia"],correct:"Lesotho",explanation:"Lesotho is an enclave surrounded entirely by South Africa."},
    {category:"Geography",difficulty:"hard",question:"What is the deepest known ocean trench?",answers:["Java Trench","Tonga Trench","Mariana Trench","Puerto Rico Trench"],correct:"Mariana Trench",explanation:"The Mariana Trench contains the deepest known ocean point."},
    {category:"Geography",difficulty:"hard",question:"Which river crosses the Equator twice?",answers:["Amazon","Congo","Nile","Zambezi"],correct:"Congo",explanation:"The Congo River crosses the Equator twice."},
    {category:"Geography",difficulty:"hard",question:"Which country has the exclave of Kaliningrad?",answers:["Poland","Lithuania","Russia","Belarus"],correct:"Russia",explanation:"Kaliningrad is a Russian territory on the Baltic Sea."},
    {category:"Geography",difficulty:"hard",question:"Which is the world's largest island that is not considered a continent?",answers:["Borneo","Madagascar","Greenland","New Guinea"],correct:"Greenland",explanation:"Greenland is the largest island by area."},
    {category:"Geography",difficulty:"hard",question:"Which desert spans parts of Mongolia and China?",answers:["Sahara","Gobi","Atacama","Namib"],correct:"Gobi",explanation:"The Gobi Desert stretches across southern Mongolia and northern China."},
    {category:"Geography",difficulty:"hard",question:"Which African lake is the source region of the White Nile?",answers:["Lake Chad","Lake Victoria","Lake Malawi","Lake Turkana"],correct:"Lake Victoria",explanation:"Lake Victoria is a major source of the White Nile."},
    {category:"Geography",difficulty:"hard",question:"Which country has the most time zones when overseas territories are included?",answers:["Russia","United States","France","China"],correct:"France",explanation:"France's overseas territories give it the most time zones overall."},
    {category:"Geography",difficulty:"hard",question:"Which channel separates Madagascar from mainland Africa?",answers:["English Channel","Mozambique Channel","Bristol Channel","Yucatan Channel"],correct:"Mozambique Channel",explanation:"The Mozambique Channel lies between Madagascar and Mozambique."},
    {category:"Geography",difficulty:"hard",question:"Which capital city is located closest to the Equator?",answers:["Nairobi","Quito","Singapore","Jakarta"],correct:"Quito",explanation:"Quito is located just south of the Equator."},

    // HISTORY — EASY
    {category:"History",difficulty:"easy",question:"Who was the first person to walk on the Moon?",answers:["Buzz Aldrin","Neil Armstrong","Yuri Gagarin","John Glenn"],correct:"Neil Armstrong",explanation:"Neil Armstrong stepped onto the Moon during Apollo 11."},
    {category:"History",difficulty:"easy",question:"Which civilization built the pyramids of Giza?",answers:["Romans","Ancient Egyptians","Greeks","Persians"],correct:"Ancient Egyptians",explanation:"Ancient Egyptians built the pyramids as royal tombs."},
    {category:"History",difficulty:"easy",question:"In which year did World War II end?",answers:["1918","1939","1945","1950"],correct:"1945",explanation:"World War II ended in 1945."},
    {category:"History",difficulty:"easy",question:"Who was the first president of the United States?",answers:["Abraham Lincoln","George Washington","John Adams","Thomas Jefferson"],correct:"George Washington",explanation:"George Washington served as the first US president."},
    {category:"History",difficulty:"easy",question:"Which ancient city was buried by the eruption of Mount Vesuvius?",answers:["Athens","Pompeii","Carthage","Sparta"],correct:"Pompeii",explanation:"Pompeii was buried in the eruption of AD 79."},
    {category:"History",difficulty:"easy",question:"Which ship famously sank in 1912?",answers:["Britannic","Titanic","Lusitania","Bismarck"],correct:"Titanic",explanation:"The Titanic sank during its maiden voyage."},
    {category:"History",difficulty:"easy",question:"Which ancient people are associated with the Colosseum?",answers:["Greeks","Romans","Mayans","Vikings"],correct:"Romans",explanation:"The Colosseum was built in ancient Rome."},
    {category:"History",difficulty:"easy",question:"Who discovered penicillin?",answers:["Louis Pasteur","Alexander Fleming","Marie Curie","Isaac Newton"],correct:"Alexander Fleming",explanation:"Fleming discovered penicillin in 1928."},
    {category:"History",difficulty:"easy",question:"Which wall divided Berlin during the Cold War?",answers:["Great Wall","Berlin Wall","Hadrian's Wall","Western Wall"],correct:"Berlin Wall",explanation:"The Berlin Wall divided East and West Berlin."},
    {category:"History",difficulty:"easy",question:"Which civilization developed democracy in ancient Athens?",answers:["Persians","Greeks","Romans","Egyptians"],correct:"Greeks",explanation:"Athenian democracy developed in ancient Greece."},

    // HISTORY — MEDIUM
    {category:"History",difficulty:"medium",question:"In which year did the French Revolution begin?",answers:["1776","1789","1815","1848"],correct:"1789",explanation:"The French Revolution began in 1789."},
    {category:"History",difficulty:"medium",question:"Who was the first woman to win a Nobel Prize?",answers:["Rosalind Franklin","Marie Curie","Ada Lovelace","Dorothy Hodgkin"],correct:"Marie Curie",explanation:"Marie Curie received the Nobel Prize in Physics in 1903."},
    {category:"History",difficulty:"medium",question:"Which empire was ruled by Suleiman the Magnificent?",answers:["Mughal","Ottoman","Roman","Mongol"],correct:"Ottoman",explanation:"Suleiman ruled the Ottoman Empire."},
    {category:"History",difficulty:"medium",question:"Which document was sealed by King John in 1215?",answers:["Bill of Rights","Magna Carta","Declaration of Independence","Treaty of Versailles"],correct:"Magna Carta",explanation:"Magna Carta limited certain powers of the English king."},
    {category:"History",difficulty:"medium",question:"Who led the Indian independence movement through nonviolent resistance?",answers:["Subhas Chandra Bose","Mahatma Gandhi","Jawaharlal Nehru","Bhagat Singh"],correct:"Mahatma Gandhi",explanation:"Gandhi became a leading figure in India's independence movement."},
    {category:"History",difficulty:"medium",question:"Which city was the capital of the Byzantine Empire?",answers:["Rome","Constantinople","Alexandria","Antioch"],correct:"Constantinople",explanation:"Constantinople was the Byzantine Empire's capital."},
    {category:"History",difficulty:"medium",question:"In which year did Sri Lanka gain independence?",answers:["1945","1948","1956","1972"],correct:"1948",explanation:"Ceylon became independent on February 4, 1948."},
    {category:"History",difficulty:"medium",question:"Which explorer's expedition completed the first circumnavigation of Earth?",answers:["Christopher Columbus","Ferdinand Magellan's expedition","James Cook","Vasco da Gama"],correct:"Ferdinand Magellan's expedition",explanation:"Magellan's expedition completed the first circumnavigation, although Magellan himself did not survive it."},
    {category:"History",difficulty:"medium",question:"Which treaty formally ended the state of war between Germany and the Allied Powers after World War I?",answers:["Treaty of Paris","Treaty of Versailles","Treaty of Rome","Treaty of Utrecht"],correct:"Treaty of Versailles",explanation:"The Treaty of Versailles was signed in 1919."},
    {category:"History",difficulty:"medium",question:"Which ancient trade route connected East Asia with the Mediterranean?",answers:["Spice Route","Silk Road","Amber Road","Royal Road"],correct:"Silk Road",explanation:"The Silk Road was a network of trade routes linking Asia and Europe."},

    // HISTORY — HARD
    {category:"History",difficulty:"hard",question:"Which peace settlement ended the Thirty Years' War in 1648?",answers:["Treaty of Utrecht","Peace of Westphalia","Treaty of Vienna","Congress of Berlin"],correct:"Peace of Westphalia",explanation:"The Peace of Westphalia ended the Thirty Years' War."},
    {category:"History",difficulty:"hard",question:"Which ancient script was deciphered using the Rosetta Stone?",answers:["Cuneiform","Egyptian hieroglyphs","Linear B","Phoenician"],correct:"Egyptian hieroglyphs",explanation:"The Rosetta Stone helped scholars decipher Egyptian hieroglyphs."},
    {category:"History",difficulty:"hard",question:"Which empire built the city of Persepolis?",answers:["Roman Empire","Achaemenid Persian Empire","Mongol Empire","Byzantine Empire"],correct:"Achaemenid Persian Empire",explanation:"Persepolis was a ceremonial capital of the Achaemenid Persian Empire."},
    {category:"History",difficulty:"hard",question:"Who was the first emperor of unified China?",answers:["Liu Bang","Qin Shi Huang","Kublai Khan","Sun Yat-sen"],correct:"Qin Shi Huang",explanation:"Qin Shi Huang unified China in 221 BCE."},
    {category:"History",difficulty:"hard",question:"Which battle in 1815 marked the final defeat of Napoleon Bonaparte?",answers:["Battle of Trafalgar","Battle of Waterloo","Battle of Austerlitz","Battle of Leipzig"],correct:"Battle of Waterloo",explanation:"Napoleon was defeated at Waterloo in 1815."},
    {category:"History",difficulty:"hard",question:"Which civilization used quipu for record keeping?",answers:["Aztecs","Incas","Mayans","Olmecs"],correct:"Incas",explanation:"The Inca used knotted cords called quipu to record information."},
    {category:"History",difficulty:"hard",question:"Which English monarch established the Church of England's break with Rome?",answers:["Henry VII","Henry VIII","Edward VI","James I"],correct:"Henry VIII",explanation:"Henry VIII separated the English church from papal authority."},
    {category:"History",difficulty:"hard",question:"Which treaty divided newly discovered lands between Spain and Portugal in 1494?",answers:["Treaty of Paris","Treaty of Tordesillas","Treaty of Utrecht","Treaty of Rome"],correct:"Treaty of Tordesillas",explanation:"The treaty established a line dividing Spanish and Portuguese claims."},
    {category:"History",difficulty:"hard",question:"Which dynasty built much of the Great Wall that exists today?",answers:["Qin dynasty","Ming dynasty","Han dynasty","Tang dynasty"],correct:"Ming dynasty",explanation:"Many of the best-known surviving sections date from the Ming dynasty."},
    {category:"History",difficulty:"hard",question:"Which ancient city was the centre of the Minoan civilization?",answers:["Mycenae","Knossos","Troy","Sparta"],correct:"Knossos",explanation:"Knossos was a major centre of Minoan civilization on Crete."},

    // TECHNOLOGY — EASY
    {category:"Technology",difficulty:"easy",question:"What does CPU stand for?",answers:["Central Processing Unit","Computer Power Unit","Central Program Utility","Core Processing User"],correct:"Central Processing Unit",explanation:"The CPU processes instructions in a computer."},
    {category:"Technology",difficulty:"easy",question:"Which company developed the Windows operating system?",answers:["Apple","Microsoft","Google","IBM"],correct:"Microsoft",explanation:"Microsoft develops Windows."},
    {category:"Technology",difficulty:"easy",question:"What does USB stand for?",answers:["Universal Serial Bus","United System Board","Universal Storage Base","User Service Block"],correct:"Universal Serial Bus",explanation:"USB is a standard for connecting devices and transferring data."},
    {category:"Technology",difficulty:"easy",question:"Which device is used to move a cursor on a desktop computer?",answers:["Printer","Mouse","Speaker","Router"],correct:"Mouse",explanation:"A computer mouse controls the pointer."},
    {category:"Technology",difficulty:"easy",question:"What does WWW stand for?",answers:["World Wide Web","World Web Window","Wide World Wire","Web World Work"],correct:"World Wide Web",explanation:"The World Wide Web is a system of linked resources accessed over the internet."},
    {category:"Technology",difficulty:"easy",question:"Which company makes the iPhone?",answers:["Samsung","Apple","Nokia","Sony"],correct:"Apple",explanation:"Apple designs and sells the iPhone."},
    {category:"Technology",difficulty:"easy",question:"What is used to store files permanently in most modern laptops?",answers:["RAM","SSD","Cache","CPU"],correct:"SSD",explanation:"An SSD stores data even when the computer is turned off."},
    {category:"Technology",difficulty:"easy",question:"Which of these is a web browser?",answers:["Photoshop","Chrome","Excel","Windows"],correct:"Chrome",explanation:"Google Chrome is a web browser."},
    {category:"Technology",difficulty:"easy",question:"What does GPS help determine?",answers:["Temperature","Location","Blood pressure","Screen brightness"],correct:"Location",explanation:"GPS uses satellite signals to calculate position."},
    {category:"Technology",difficulty:"easy",question:"Which technology allows devices to connect wirelessly over short distances?",answers:["Bluetooth","Ethernet","HDMI","VGA"],correct:"Bluetooth",explanation:"Bluetooth is designed for short-range wireless communication."},

    // TECHNOLOGY — MEDIUM
    {category:"Technology",difficulty:"medium",question:"What does HTML stand for?",answers:["HyperText Markup Language","High Transfer Machine Language","Hyperlink Text Management Language","Home Tool Markup Language"],correct:"HyperText Markup Language",explanation:"HTML structures content on the web."},
    {category:"Technology",difficulty:"medium",question:"Which number system do computers fundamentally use?",answers:["Decimal","Binary","Octal","Roman"],correct:"Binary",explanation:"Digital computers represent information using binary values."},
    {category:"Technology",difficulty:"medium",question:"What does DNS translate domain names into?",answers:["Passwords","IP addresses","Email messages","File formats"],correct:"IP addresses",explanation:"DNS resolves domain names to network addresses."},
    {category:"Technology",difficulty:"medium",question:"Which programming language is commonly used for web interactivity?",answers:["JavaScript","SQL","HTML","CSS"],correct:"JavaScript",explanation:"JavaScript adds interactive behavior to websites."},
    {category:"Technology",difficulty:"medium",question:"What is an algorithm?",answers:["A computer screen","A set of steps to solve a problem","A storage device","A programming language"],correct:"A set of steps to solve a problem",explanation:"An algorithm is a defined procedure for completing a task."},
    {category:"Technology",difficulty:"medium",question:"Which protocol is commonly used to securely browse websites?",answers:["HTTP","HTTPS","FTP","SMTP"],correct:"HTTPS",explanation:"HTTPS uses encryption to protect web communication."},
    {category:"Technology",difficulty:"medium",question:"What does RAM stand for?",answers:["Read Access Memory","Random Access Memory","Rapid Application Module","Remote Allocation Machine"],correct:"Random Access Memory",explanation:"RAM temporarily holds data used by active programs."},
    {category:"Technology",difficulty:"medium",question:"What is open-source software?",answers:["Software with publicly available source code","Software that never needs updates","Software without a user interface","Software that only works offline"],correct:"Software with publicly available source code",explanation:"Open-source licenses allow people to inspect and often modify the source code."},
    {category:"Technology",difficulty:"medium",question:"Which company created the Android operating system originally?",answers:["Apple","Android Inc.","IBM","Nokia"],correct:"Android Inc.",explanation:"Android Inc. developed Android before Google acquired the company."},
    {category:"Technology",difficulty:"medium",question:"What is cloud computing?",answers:["Weather forecasting","Using remote computing resources over a network","Saving files only on USB drives","Connecting two monitors"],correct:"Using remote computing resources over a network",explanation:"Cloud computing provides computing services over the internet."},

    // TECHNOLOGY — HARD
    {category:"Technology",difficulty:"hard",question:"What does SQL stand for?",answers:["Structured Query Language","System Quality Logic","Sequential Question List","Standard Queue Language"],correct:"Structured Query Language",explanation:"SQL is used to manage and query relational databases."},
    {category:"Technology",difficulty:"hard",question:"Which data structure follows the Last In, First Out principle?",answers:["Queue","Stack","Tree","Graph"],correct:"Stack",explanation:"The most recently added item is removed first from a stack."},
    {category:"Technology",difficulty:"hard",question:"What is the main purpose of a cryptographic hash function?",answers:["Compress images","Produce a fixed-size digest from input data","Increase internet speed","Encrypt a screen"],correct:"Produce a fixed-size digest from input data",explanation:"Hash functions map input data to a fixed-length output."},
    {category:"Technology",difficulty:"hard",question:"Which network layer handles routing in the OSI model?",answers:["Physical","Data Link","Network","Application"],correct:"Network",explanation:"The OSI network layer handles logical addressing and routing."},
    {category:"Technology",difficulty:"hard",question:"What does API stand for?",answers:["Application Programming Interface","Automated Program Internet","Advanced Processing Input","Application Protocol Integration"],correct:"Application Programming Interface",explanation:"An API defines how software components communicate."},
    {category:"Technology",difficulty:"hard",question:"Which language is primarily used to query relational databases?",answers:["Python","SQL","JavaScript","C"],correct:"SQL",explanation:"SQL is the standard language for many relational database systems."},
    {category:"Technology",difficulty:"hard",question:"What is the time complexity of binary search on a sorted array?",answers:["O(n)","O(log n)","O(n²)","O(1)"],correct:"O(log n)",explanation:"Binary search halves the remaining search space each step."},
    {category:"Technology",difficulty:"hard",question:"What is a compiler primarily responsible for?",answers:["Translating source code","Cleaning hardware","Connecting to Wi-Fi","Managing passwords"],correct:"Translating source code",explanation:"A compiler translates source code into another form, often machine code."},
    {category:"Technology",difficulty:"hard",question:"Which protocol assigns IP addresses automatically on a network?",answers:["DNS","DHCP","FTP","SSH"],correct:"DHCP",explanation:"DHCP automatically provides network configuration to devices."},
    {category:"Technology",difficulty:"hard",question:"What does GPU stand for?",answers:["General Processing Utility","Graphics Processing Unit","Global Program Unit","Graphical Power Utility"],correct:"Graphics Processing Unit",explanation:"A GPU performs highly parallel computations, especially for graphics."},

    // NATURE — EASY
    {category:"Nature",difficulty:"easy",question:"What is the largest animal on Earth?",answers:["African elephant","Blue whale","Giraffe","Great white shark"],correct:"Blue whale",explanation:"The blue whale is the largest known animal."},
    {category:"Nature",difficulty:"easy",question:"Which animal is known as the king of the jungle?",answers:["Tiger","Lion","Elephant","Leopard"],correct:"Lion",explanation:"The lion is commonly known by this title."},
    {category:"Nature",difficulty:"easy",question:"What is the process by which plants make food using sunlight?",answers:["Respiration","Photosynthesis","Digestion","Fermentation"],correct:"Photosynthesis",explanation:"Photosynthesis uses light energy to produce sugars."},
    {category:"Nature",difficulty:"easy",question:"Which bird is famous for its ability to mimic human speech?",answers:["Eagle","Parrot","Penguin","Ostrich"],correct:"Parrot",explanation:"Many parrot species can imitate sounds."},
    {category:"Nature",difficulty:"easy",question:"Which animal is the tallest living land animal?",answers:["Camel","Giraffe","Elephant","Ostrich"],correct:"Giraffe",explanation:"Giraffes are the tallest living land animals."},
    {category:"Nature",difficulty:"easy",question:"What do caterpillars become?",answers:["Beetles","Butterflies or moths","Spiders","Dragonflies"],correct:"Butterflies or moths",explanation:"Caterpillars are the larval stage of butterflies and moths."},
    {category:"Nature",difficulty:"easy",question:"Which part of a tree usually absorbs water from soil?",answers:["Branches","Roots","Flowers","Fruit"],correct:"Roots",explanation:"Roots absorb water and nutrients."},
    {category:"Nature",difficulty:"easy",question:"Which animal is known for carrying its home on its back?",answers:["Rabbit","Turtle","Fox","Deer"],correct:"Turtle",explanation:"A turtle has a protective shell."},
    {category:"Nature",difficulty:"easy",question:"What is a baby frog called?",answers:["Cub","Tadpole","Chick","Calf"],correct:"Tadpole",explanation:"A tadpole is the aquatic larval stage of a frog."},
    {category:"Nature",difficulty:"easy",question:"Which animal is known for changing its colour?",answers:["Dolphin","Chameleon","Horse","Panda"],correct:"Chameleon",explanation:"Many chameleons can change their skin colour."},

    // NATURE — MEDIUM
    {category:"Nature",difficulty:"medium",question:"What is the largest species of penguin?",answers:["King Penguin","Emperor Penguin","Gentoo Penguin","Adelie Penguin"],correct:"Emperor Penguin",explanation:"Emperor penguins are the largest living penguin species."},
    {category:"Nature",difficulty:"medium",question:"Which layer of the atmosphere contains most weather events?",answers:["Stratosphere","Troposphere","Mesosphere","Thermosphere"],correct:"Troposphere",explanation:"Most clouds and weather occur in the troposphere."},
    {category:"Nature",difficulty:"medium",question:"What is the term for animals active mainly at night?",answers:["Diurnal","Nocturnal","Crepuscular","Aquatic"],correct:"Nocturnal",explanation:"Nocturnal animals are mainly active during the night."},
    {category:"Nature",difficulty:"medium",question:"Which plant is known for trapping insects?",answers:["Fern","Venus flytrap","Bamboo","Cactus"],correct:"Venus flytrap",explanation:"The Venus flytrap captures insects using modified leaves."},
    {category:"Nature",difficulty:"medium",question:"What is the largest living land carnivore?",answers:["Tiger","Polar Bear","Lion","Wolf"],correct:"Polar Bear",explanation:"Polar bears are the largest living land carnivores."},
    {category:"Nature",difficulty:"medium",question:"Which gas is released during photosynthesis?",answers:["Nitrogen","Oxygen","Methane","Hydrogen"],correct:"Oxygen",explanation:"Oxygen is released when water is split during photosynthesis."},
    {category:"Nature",difficulty:"medium",question:"What is the main food source of giant pandas?",answers:["Fish","Bamboo","Insects","Grasshoppers"],correct:"Bamboo",explanation:"Giant pandas feed mainly on bamboo."},
    {category:"Nature",difficulty:"medium",question:"Which ecosystem is characterized by permanently frozen subsoil?",answers:["Savanna","Tundra","Rainforest","Coral reef"],correct:"Tundra",explanation:"Permafrost is a defining feature of many tundra regions."},
    {category:"Nature",difficulty:"medium",question:"What is the study of fungi called?",answers:["Botany","Mycology","Ecology","Zoology"],correct:"Mycology",explanation:"Mycology is the scientific study of fungi."},
    {category:"Nature",difficulty:"medium",question:"Which animal group has three pairs of legs?",answers:["Arachnids","Insects","Crustaceans","Molluscs"],correct:"Insects",explanation:"Adult insects typically have six legs."},

    // NATURE — HARD
    {category:"Nature",difficulty:"hard",question:"What is the scientific term for animals that maintain a relatively constant internal body temperature?",answers:["Ectotherms","Endotherms","Autotrophs","Decomposers"],correct:"Endotherms",explanation:"Endotherms generate heat internally to regulate body temperature."},
    {category:"Nature",difficulty:"hard",question:"Which biome has the greatest terrestrial biodiversity?",answers:["Tundra","Tropical rainforest","Temperate grassland","Taiga"],correct:"Tropical rainforest",explanation:"Tropical rainforests contain exceptionally high species diversity."},
    {category:"Nature",difficulty:"hard",question:"What is the largest living coral reef system?",answers:["Belize Barrier Reef","Great Barrier Reef","Red Sea Reef","New Caledonia Reef"],correct:"Great Barrier Reef",explanation:"The Great Barrier Reef lies off northeastern Australia."},
    {category:"Nature",difficulty:"hard",question:"Which phenomenon describes seasonal movement of animals between regions?",answers:["Hibernation","Migration","Mimicry","Camouflage"],correct:"Migration",explanation:"Migration is regular movement between locations, often seasonally."},
    {category:"Nature",difficulty:"hard",question:"What is the scientific name of the Asian elephant?",answers:["Loxodonta africana","Elephas maximus","Panthera leo","Rhinoceros unicornis"],correct:"Elephas maximus",explanation:"Elephas maximus is the scientific name of the Asian elephant."},
    {category:"Nature",difficulty:"hard",question:"Which organisms are primary producers in most ocean ecosystems?",answers:["Sharks","Phytoplankton","Dolphins","Jellyfish"],correct:"Phytoplankton",explanation:"Phytoplankton convert sunlight into chemical energy."},
    {category:"Nature",difficulty:"hard",question:"What is the term for a relationship where both species benefit?",answers:["Parasitism","Mutualism","Competition","Predation"],correct:"Mutualism",explanation:"Mutualism is an interaction that benefits both partners."},
    {category:"Nature",difficulty:"hard",question:"Which tree produces acorns?",answers:["Pine","Oak","Maple","Birch"],correct:"Oak",explanation:"Acorns are the nuts produced by oak trees."},
    {category:"Nature",difficulty:"hard",question:"Which animal has the highest blood pressure among living animals?",answers:["Giraffe","Blue Whale","Elephant","Horse"],correct:"Giraffe",explanation:"Giraffes need high blood pressure to move blood up to their elevated brains."},
    {category:"Nature",difficulty:"hard",question:"What is the term for the variety of life in an ecosystem?",answers:["Biomass","Biodiversity","Population","Succession"],correct:"Biodiversity",explanation:"Biodiversity includes the variety of species, genes and ecosystems."},

    // GENERAL KNOWLEDGE — EASY
    {category:"General Knowledge",difficulty:"easy",question:"How many days are in a leap year?",answers:["364","365","366","367"],correct:"366",explanation:"A leap year has one extra day in February."},
    {category:"General Knowledge",difficulty:"easy",question:"Which language has the most native speakers worldwide?",answers:["English","Mandarin Chinese","Spanish","Hindi"],correct:"Mandarin Chinese",explanation:"Mandarin Chinese has the largest number of native speakers."},
    {category:"General Knowledge",difficulty:"easy",question:"How many rings are on the Olympic symbol?",answers:["Four","Five","Six","Seven"],correct:"Five",explanation:"The Olympic symbol contains five interlocking rings."},
    {category:"General Knowledge",difficulty:"easy",question:"Which instrument has keys, pedals and strings?",answers:["Guitar","Piano","Flute","Violin"],correct:"Piano",explanation:"A piano produces sound when hammers strike strings."},
    {category:"General Knowledge",difficulty:"easy",question:"What is the currency of Japan?",answers:["Won","Yuan","Yen","Baht"],correct:"Yen",explanation:"The Japanese yen is Japan's currency."},
    {category:"General Knowledge",difficulty:"easy",question:"How many sides does a hexagon have?",answers:["Five","Six","Seven","Eight"],correct:"Six",explanation:"A hexagon is a six-sided polygon."},
    {category:"General Knowledge",difficulty:"easy",question:"Which sport uses a shuttlecock?",answers:["Tennis","Badminton","Squash","Table tennis"],correct:"Badminton",explanation:"Badminton is played using a shuttlecock."},
    {category:"General Knowledge",difficulty:"easy",question:"Which animal is the symbol of the World Wide Fund for Nature?",answers:["Tiger","Giant panda","Elephant","Polar bear"],correct:"Giant panda",explanation:"The giant panda is the WWF's recognizable symbol."},
    {category:"General Knowledge",difficulty:"easy",question:"What is the main ingredient in traditional hummus?",answers:["Lentils","Chickpeas","Rice","Potatoes"],correct:"Chickpeas",explanation:"Traditional hummus is made primarily from chickpeas."},
    {category:"General Knowledge",difficulty:"easy",question:"Which month has the fewest days in a common year?",answers:["January","February","April","November"],correct:"February",explanation:"February has 28 days in a common year."},

    // GENERAL KNOWLEDGE — MEDIUM
    {category:"General Knowledge",difficulty:"medium",question:"Who wrote the novel '1984'?",answers:["Aldous Huxley","George Orwell","J.R.R. Tolkien","Ray Bradbury"],correct:"George Orwell",explanation:"George Orwell published Nineteen Eighty-Four in 1949."},
    {category:"General Knowledge",difficulty:"medium",question:"What is the smallest prime number?",answers:["0","1","2","3"],correct:"2",explanation:"Two is the smallest prime number and the only even prime."},
    {category:"General Knowledge",difficulty:"medium",question:"Which country hosted the first modern Olympic Games in 1896?",answers:["France","Greece","Italy","United Kingdom"],correct:"Greece",explanation:"The first modern Olympics were held in Athens."},
    {category:"General Knowledge",difficulty:"medium",question:"What is the hardest naturally occurring mineral?",answers:["Quartz","Diamond","Topaz","Corundum"],correct:"Diamond",explanation:"Diamond ranks 10 on the Mohs hardness scale."},
    {category:"General Knowledge",difficulty:"medium",question:"Which artist painted the Mona Lisa?",answers:["Michelangelo","Leonardo da Vinci","Raphael","Vincent van Gogh"],correct:"Leonardo da Vinci",explanation:"Leonardo da Vinci painted the Mona Lisa."},
    {category:"General Knowledge",difficulty:"medium",question:"What is the official currency of the United Kingdom?",answers:["Euro","Pound sterling","Dollar","Franc"],correct:"Pound sterling",explanation:"The pound sterling is the UK's currency."},
    {category:"General Knowledge",difficulty:"medium",question:"Which planet is named after the Roman god of war?",answers:["Venus","Mars","Jupiter","Saturn"],correct:"Mars",explanation:"Mars was named after the Roman god of war."},
    {category:"General Knowledge",difficulty:"medium",question:"What is the study of earthquakes called?",answers:["Meteorology","Seismology","Volcanology","Oceanography"],correct:"Seismology",explanation:"Seismology studies earthquakes and seismic waves."},
    {category:"General Knowledge",difficulty:"medium",question:"Which country gifted the Statue of Liberty to the United States?",answers:["France","Spain","Italy","Germany"],correct:"France",explanation:"France gifted the statue to the United States in 1886."},
    {category:"General Knowledge",difficulty:"medium",question:"How many bones are typically present in an adult human skeleton?",answers:["186","206","226","246"],correct:"206",explanation:"A typical adult skeleton has 206 bones."},

    // GENERAL KNOWLEDGE — HARD
    {category:"General Knowledge",difficulty:"hard",question:"Which book begins with the line 'Call me Ishmael'?",answers:["Moby-Dick","The Great Gatsby","Dracula","Frankenstein"],correct:"Moby-Dick",explanation:"The opening line is from Herman Melville's Moby-Dick."},
    {category:"General Knowledge",difficulty:"hard",question:"What is the only letter that does not appear in any US state name?",answers:["X","Q","Z","J"],correct:"Q",explanation:"The letter Q does not appear in any of the 50 US state names."},
    {category:"General Knowledge",difficulty:"hard",question:"Which composer wrote 'The Four Seasons'?",answers:["Mozart","Antonio Vivaldi","Beethoven","Bach"],correct:"Antonio Vivaldi",explanation:"Vivaldi composed the famous set of violin concertos."},
    {category:"General Knowledge",difficulty:"hard",question:"Which is the world's oldest continuously operating university according to UNESCO and Guinness World Records?",answers:["University of Oxford","University of Bologna","University of al-Qarawiyyin","University of Paris"],correct:"University of al-Qarawiyyin",explanation:"Al-Qarawiyyin in Fez, Morocco, dates to 859 CE."},
    {category:"General Knowledge",difficulty:"hard",question:"Which language family does Finnish belong to?",answers:["Germanic","Romance","Uralic","Slavic"],correct:"Uralic",explanation:"Finnish is a member of the Uralic language family."},
    {category:"General Knowledge",difficulty:"hard",question:"Who developed the first widely recognized periodic table?",answers:["Dmitri Mendeleev","John Dalton","Niels Bohr","Antoine Lavoisier"],correct:"Dmitri Mendeleev",explanation:"Mendeleev published his periodic table in 1869."},
    {category:"General Knowledge",difficulty:"hard",question:"Which country was formerly called Ceylon?",answers:["Maldives","Sri Lanka","Myanmar","Malaysia"],correct:"Sri Lanka",explanation:"Ceylon became known as Sri Lanka in 1972."},
    {category:"General Knowledge",difficulty:"hard",question:"Which mathematician is associated with the incompleteness theorems?",answers:["Alan Turing","Kurt Gödel","David Hilbert","Bertrand Russell"],correct:"Kurt Gödel",explanation:"Gödel published his incompleteness theorems in 1931."},
    {category:"General Knowledge",difficulty:"hard",question:"What is the SI base unit of luminous intensity?",answers:["Lumen","Lux","Candela","Watt"],correct:"Candela",explanation:"The candela is the SI base unit for luminous intensity."},
    {category:"General Knowledge",difficulty:"hard",question:"Which architect designed the famous Sagrada Família basilica?",answers:["Frank Lloyd Wright","Antoni Gaudí","Le Corbusier","I. M. Pei"],correct:"Antoni Gaudí",explanation:"Antoni Gaudí designed Barcelona's Sagrada Família."}
];

// Application settings
const categories = [
    { name: "Science", detail: "Discover how things work" },
    { name: "Geography", detail: "Explore our planet" },
    { name: "History", detail: "Travel through time" },
    { name: "Technology", detail: "Ideas that changed the world" },
    { name: "Nature", detail: "The living world" },
    { name: "General Knowledge", detail: "A bit of everything" }
];

let selectedCategory = "Science";
let selectedDifficulty = "easy";
let selectedCount = 10;
let quizQuestions = [];
let currentQuestion = 0;
let score = 0;
let hasAnswered = false;

const $ = (id) => document.getElementById(id);

function setup() {
    // Create the category cards.
    $("categories").innerHTML = categories.map((category) => `
        <button
            class="category-card ${category.name === selectedCategory ? "selected" : ""}"
            data-category="${category.name}"
            type="button"
            aria-pressed="${category.name === selectedCategory}"
        >
            <strong>${category.name}</strong>
            <span>${category.detail}</span>
        </button>
    `).join("");

    // Handle category selection.
    $("categories").addEventListener("click", (event) => {
        const button = event.target.closest("[data-category]");
        if (!button) return;

        selectedCategory = button.dataset.category;
        updateSelection("[data-category]", button);
    });

    // Handle difficulty selection.
    $("difficulties").addEventListener("click", (event) => {
        const button = event.target.closest("[data-level]");
        if (!button) return;

        selectedDifficulty = button.dataset.level;
        updateSelection("[data-level]", button);
    });

    // Handle question count selection.
    $("question-count").addEventListener("click", (event) => {
        const button = event.target.closest("[data-count]");
        if (!button) return;

        selectedCount = Number(button.dataset.count);
        updateSelection("[data-count]", button);
    });

    $("start-btn").addEventListener("click", startQuiz);
    $("next-btn").addEventListener("click", nextQuestion);
    $("quit-btn").addEventListener("click", returnHome);
    $("restart-btn").addEventListener("click", startQuiz);
    $("home-btn").addEventListener("click", returnHome);
}

function updateSelection(selector, selectedButton) {
    document.querySelectorAll(selector).forEach((button) => {
        const isSelected = button === selectedButton;
        button.classList.toggle("selected", isSelected);
        button.setAttribute("aria-pressed", String(isSelected));
    });
}

function shuffle(items) {
    const copy = [...items];

    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }

    return copy;
}

function startQuiz() {
    const availableQuestions = questions.filter((question) =>
        question.category === selectedCategory &&
        question.difficulty === selectedDifficulty
    );

    if (availableQuestions.length === 0) {
        alert("There are no questions available for this selection.");
        return;
    }

    // Each category and difficulty currently has 10 questions.
    quizQuestions = shuffle(availableQuestions).slice(
        0,
        Math.min(selectedCount, availableQuestions.length)
    );

    currentQuestion = 0;
    score = 0;
    hasAnswered = false;

    $("home-screen").hidden = true;
    $("result-screen").hidden = true;
    $("quiz-screen").hidden = false;

    $("quiz-category").textContent = selectedCategory.toUpperCase();

    showQuestion();
}

function showQuestion() {
    hasAnswered = false;

    const question = quizQuestions[currentQuestion];
    const progress = (currentQuestion / quizQuestions.length) * 100;

    $("progress").textContent =
        `Question ${currentQuestion + 1} of ${quizQuestions.length}`;

    $("score-live").textContent =
        `${score} ${score === 1 ? "point" : "points"}`;

    $("progress-fill").style.width = `${progress}%`;
    $("question").textContent = question.question;

    $("feedback").textContent = "";
    $("feedback").className = "feedback";
    $("next-btn").hidden = true;

    const letters = ["A", "B", "C", "D"];
    const shuffledAnswers = shuffle(question.answers);

    $("answers").innerHTML = shuffledAnswers.map((answer, index) => `
        <button
            class="answer-button"
            type="button"
            data-answer="${escapeAttribute(answer)}"
        >
            <span class="answer-letter">${letters[index]}</span>
            <span>${escapeHTML(answer)}</span>
        </button>
    `).join("");

    $("answers").querySelectorAll(".answer-button").forEach((button) => {
        button.addEventListener("click", () => checkAnswer(button, question));
    });
}

function checkAnswer(button, question) {
    if (hasAnswered) return;

    hasAnswered = true;

    const chosenAnswer = button.dataset.answer;
    const isCorrect = chosenAnswer === question.correct;

    if (isCorrect) {
        score++;
    }

    // Disable all answers and highlight the correct one.
    $("answers").querySelectorAll(".answer-button").forEach((answerButton) => {
        answerButton.disabled = true;

        if (answerButton.dataset.answer === question.correct) {
            answerButton.classList.add("correct");
        } else if (answerButton === button) {
            answerButton.classList.add("wrong");
        }
    });

    // Show feedback and the explanation.
    const feedback = $("feedback");

    feedback.className = `feedback ${isCorrect ? "correct" : "wrong"}`;

    feedback.textContent = isCorrect
        ? `Correct! ${question.explanation}`
        : `Not quite. The correct answer is ${question.correct}. ${question.explanation}`;

    $("score-live").textContent =
        `${score} ${score === 1 ? "point" : "points"}`;

    $("progress-fill").style.width =
        `${((currentQuestion + 1) / quizQuestions.length) * 100}%`;

    $("next-btn").hidden = false;

    $("next-btn").textContent =
        currentQuestion === quizQuestions.length - 1
            ? "See your results"
            : "Next question";
}

function nextQuestion() {
    if (!hasAnswered) return;

    currentQuestion++;

    if (currentQuestion < quizQuestions.length) {
        showQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    $("quiz-screen").hidden = true;
    $("result-screen").hidden = false;

    const total = quizQuestions.length;
    const percentage = Math.round((score / total) * 100);

    $("final-score").textContent =
        `You scored ${score} out of ${total}.`;

    $("percentage").textContent = `${percentage}%`;
    $("correct-count").textContent = `${score}/${total}`;

    let heading = "Good effort!";
    let message = "Every question is a chance to learn something new.";

    if (percentage === 100) {
        heading = "Perfect score!";
        message = "Outstanding. You got every question right!";
    } else if (percentage >= 80) {
        heading = "Brilliant work!";
        message = "You really know your stuff. Keep that curiosity going.";
    } else if (percentage >= 50) {
        heading = "Nicely done!";
        message = "A solid attempt. A little more practice and you'll improve.";
    }

    $("result-heading").textContent = heading;
    $("result-message").textContent = message;
}

function returnHome() {
    $("quiz-screen").hidden = true;
    $("result-screen").hidden = true;
    $("home-screen").hidden = false;
}

// Keep question text safe when it is inserted into HTML.
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

function escapeAttribute(value) {
    return escapeHTML(value);
}

// Start the app after the page has loaded.
setup();