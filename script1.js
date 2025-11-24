const questions = {
1: {
text: "Computer security is defined as the protection of computer systems from which of the following?",
options: ["Theft or damage to hardware, software, or data", "Only hardware damage", "Only software updates", "Only network speed issues"],
correct: "1",
image: ''
},
2: {
text: "Computer security is also known by which other term?",
options: ["Cyber-security", "Nano-security", "Quantum security", "Visual security"],
correct: "1",
image: ''
},
3: {
text: "Internet security is a branch of computer security specifically related to which area?",
options: ["Internet and web-related security", "Mobile network repair", "Satellite communication only", "Hardware manufacturing"],
correct: "1",
image: ''
},
4: {
text: "The Internet is considered which type of channel for exchanging information?",
options: ["Insecure channel", "Fully secure channel", "Encrypted-only channel", "Private channel"],
correct: "1",
image: ''
},
5: {
text: "Which of the following is NOT listed as a risk associated with the Internet?",
options: ["Phishing", "Online viruses", "Trojans", "Quantum tunneling"],
correct: "4",
image: ''
},
6: {
text: "Which method is mentioned as a way to protect the transfer of data over the Internet?",
options: ["Encryption", "Defragmentation", "Low bandwidth mode", "Removing cookies"],
correct: "1",
image: ''
},
7: {
text: "A cyber-attack is an exploitation of what?",
options: ["Computer systems and networks", "Only keyboards", "Only printers", "Only monitors"],
correct: "1",
image: ''
},
8: {
text: "Cyber-attacks use malicious code to alter computer code, logic or data and lead to which of the following?",
options: ["Cybercrimes like information and identity theft", "Improved software updates", "Faster CPU speed", "Better internet connection"],
correct: "1",
image: ''
},
9: {
text: "Which of the following is a category of attacks?",
options: ["Web-based attacks", "Nuclear attacks", "Laser attacks", "Biological attacks"],
correct: "1",
image: ''
},
10: {
text: "Web-based attacks occur on which of the following?",
options: ["Websites or web applications", "Mobile batteries", "USB cables", "Offline printers"],
correct: "1",
image: ''
},
11: {
text: "Injection attacks work by doing what?",
options: ["Injecting data into a web application to manipulate it", "Fixing server speed", "Cleaning browser cache", "Blocking internet traffic"],
correct: "1",
image: ''
},
12: {
text: "Which of the following is an example of an injection attack?",
options: ["SQL Injection", "Bluetooth pairing", "RAM overclocking", "Keyboard buffering"],
correct: "1",
image: ''
},
13: {
text: "DNS spoofing introduces data into which component?",
options: ["A DNS resolver's cache", "A printer queue", "A RAM slot", "A GPU driver"],
correct: "1",
image: ''
},
14: {
text: "DNS spoofing causes a name server to return what?",
options: ["Incorrect IP address", "Correct MAC address", "Encrypted password", "Optimized network route"],
correct: "1",
image: ''
},
15: {
text: "Session hijacking is a security attack on what?",
options: ["A user session over a protected network", "A phone battery", "A keyboard port", "A system BIOS"],
correct: "1",
image: ''
},
16: {
text: "In session hijacking, attackers steal cookies to gain access to what?",
options: ["User data", "Electric signals", "Printer ink level", "Motherboard voltage"],
correct: "1",
image: ''
},
17: {
text: "Phishing attempts to steal which type of information?",
options: ["Login credentials and credit card numbers", "Movie preferences", "Wallpaper images", "System fonts"],
correct: "1",
image: ''
},
18: {
text: "Brute force attacks use which method?",
options: ["Trial and error guesses", "Thermal scanning", "Magnetic pulses", "Audio commands"],
correct: "1",
image: ''
},
19: {
text: "Brute force attacks aim to obtain which type of data?",
options: ["User passwords and PINs", "Motherboard serial numbers", "Monitor refresh rate", "Printer model number"],
correct: "1",
image: ''
},
20: {
text: "A denial-of-service attack aims to make what unavailable?",
options: ["A server or network resource", "A mouse device", "A keyboard", "A webcam"],
correct: "1",
image: ''
},
21: {
text: "A denial-of-service attack uses how many systems to attack a server?",
options: ["Single system and single internet connection", "Hundreds of systems", "A satellite link", "Only offline devices"],
correct: "1",
image: ''
},
22: {
text: "Volume-based DoS attacks are measured in what?",
options: ["Bit per second", "Kilograms", "Watts", "Decibels"],
correct: "1",
image: ''
},
23: {
text: "Protocol attacks consume what?",
options: ["Actual server resources", "Battery power", "User screen brightness", "Processor cache only"],
correct: "1",
image: ''
},
24: {
text: "Application layer attacks aim to do what?",
options: ["Crash the web server", "Change screen color", "Update browser", "Boost Wi-Fi speed"],
correct: "1",
image: ''
},
25: {
text: "Dictionary attacks work by using what?",
options: ["A list of commonly used passwords", "A list of system drivers", "A list of IP addresses", "A list of hardware parts"],
correct: "1",
image: ''
},
26: {
text: "URL interpretation attacks allow attackers to do what?",
options: ["Change parts of a URL to access unauthorized pages", "Increase bandwidth", "Adjust display size", "Change system date"],
correct: "1",
image: ''
},
27: {
text: "File inclusion attacks allow attackers to access what?",
options: ["Unauthorized or essential files on a web server", "CD-ROM data", "TV remote settings", "Embedded chips"],
correct: "1",
image: ''
},
28: {
text: "Man-in-the-middle attacks allow an attacker to do what?",
options: ["Intercept and modify data between client and server", "Increase CPU temperature", "Replace RAM physically", "Format hard drives remotely"],
correct: "1",
image: ''
},
29: {
text: "System-based attacks are intended to compromise what?",
options: ["A computer or a computer network", "Only printers", "Only mobile phones", "Only wireless routers"],
correct: "1",
image: ''
},
30: {
text: "A computer virus replicates itself by doing what?",
options: ["Modifying other programs and inserting its own code", "Upgrading RAM", "Cleaning hard disks", "Increasing processor speed"],
correct: "1",
image: ''
},
31: {
text: "When a computer virus successfully replicates, the affected areas are said to be what?",
options: ["Infected", "Encrypted", "Compressed", "Formatted"],
correct: "1",
image: ''
},
32: {
text: "A virus can spread by opening what?",
options: ["Email attachments", "Font files", "Calculator app", "Wallpaper images"],
correct: "1",
image: ''
},
33: {
text: "A virus can spread by clicking on what type of file?",
options: ["Executable file", "Audio file", "PDF file", "Image file"],
correct: "1",
image: ''
},
34: {
text: "A virus can also spread by visiting what?",
options: ["Infected websites or advertisements", "Online dictionary", "Cloud backup", "Search engine homepage"],
correct: "1",
image: ''
},
35: {
text: "Viruses can spread through infected removable devices such as what?",
options: ["USB drives", "Monitors", "Speakers", "Keyboards"],
correct: "1",
image: ''
},
36: {
text: "Once a virus infects the host, it can corrupt or do what to data?",
options: ["Delete data", "Compress data", "Translate data", "Encrypt data automatically"],
correct: "1",
image: ''
},
37: {
text: "In worst cases, a virus can delete what?",
options: ["Everything on the hard disk", "Only temporary files", "Only cookies", "Only browser history"],
correct: "1",
image: ''
},
38: {
text: "The main purpose of a computer virus is to do what?",
options: ["Disrupt computer operation", "Increase system speed", "Improve graphics", "Add security patches"],
correct: "1",
image: ''
},
39: {
text: "Ripper, Stuxnet, Petya, and WannaCry are examples of what?",
options: ["Computer viruses", "Programming languages", "Authentication tools", "Database systems"],
correct: "1",
image: ''
},
40: {
text: "A computer worm is a malicious program that does what?",
options: ["Self-replicates and affects functions of software and hardware", "Improves internet speed", "Cleans up RAM", "Reduces software size"],
correct: "1",
image: ''
},
41: {
text: "Before widespread networks, worms spread mainly through what?",
options: ["Infected storage media like floppy disks", "CD-ROM drivers", "Cloud storage", "Bluetooth devices"],
correct: "1",
image: ''
},
42: {
text: "USB drives are still a common vector for what?",
options: ["Computer worms", "Firewall updates", "Wi-Fi boosters", "VPN installations"],
correct: "1",
image: ''
},
43: {
text: "Computer worms spread with no human intervention after they are what?",
options: ["Started", "Downloaded", "Viewed", "Scanned"],
correct: "1",
image: ''
},
44: {
text: "Viruses usually require what to spread?",
options: ["User action", "High RAM", "High bandwidth", "A proxy server"],
correct: "1",
image: ''
},
45: {
text: "A Trojan horse misleads users about what?",
options: ["Its true intent", "Its storage size", "Its file format", "Its installation date"],
correct: "1",
image: ''
},
46: {
text: "Trojans are generally spread through which method?",
options: ["Social engineering", "CPU heating", "Data compression", "File indexing"],
correct: "1",
image: ''
},
47: {
text: "Trojans may allow attackers to access which type of information?",
options: ["Banking information and passwords", "Audio files only", "Printer settings", "Wallpapers"],
correct: "1",
image: ''
},
48: {
text: "Ransomware attacks are commonly carried out using what?",
options: ["Trojans", "Browsers", "Firewalls", "Operating system updates"],
correct: "1",
image: ''
},
49: {
text: "Trojans can create what to give malicious users access?",
options: ["Backdoors", "Antivirus patches", "Secure tunnels", "Firewall rules"],
correct: "1",
image: ''
},
50: {
text: "Unlike viruses and worms, Trojans do not do what?",
options: ["Inject themselves into other files", "Display ads", "Use system memory", "Send emails"],
correct: "1",
image: ''
},
51: {
text: "Malware is any software used to do what?",
options: ["Disrupt operations or gather sensitive information", "Improve graphics", "Enhance RAM speed", "Protect user privacy"],
correct: "1",
image: ''
},
52: {
text: "Malware can appear in which form?",
options: ["Executable code or scripts", "Keyboard signals", "Wi-Fi waves", "Bluetooth pairing requests"],
correct: "1",
image: ''
},
53: {
text: "Ransomware infects a computer with the intention of doing what?",
options: ["Extorting money", "Improving software", "Compressing files", "Repairing data"],
correct: "1",
image: ''
},
54: {
text: "Spyware infiltrates a device to steal what?",
options: ["Internet usage data and sensitive information", "Wallpaper images", "Volume settings", "Clock settings"],
correct: "1",
image: ''
},
55: {
text: "Spyware can be installed through which method?",
options: ["Opening an email attachment containing malicious software", "Changing wallpaper", "Deleting cookies", "Installing antivirus"],
correct: "1",
image: ''
},
56: {
text: "Adware generates revenue by automatically doing what?",
options: ["Generating online advertisements", "Creating backup files", "Boosting CPU performance", "Improving RAM"],
correct: "1",
image: ''
},
57: {
text: "Adware may generate revenue on a pay-per-click basis when what happens?",
options: ["User clicks the advertisement", "User opens Control Panel", "User installs RAM", "User restarts PC"],
correct: "1",
image: ''
},
58: {
text: "A keylogger stores what?",
options: ["All keystrokes of a computer", "All mouse clicks", "Screen brightness levels", "Connected device list"],
correct: "1",
image: ''
},
59: {
text: "Keyloggers can record which type of personal information?",
options: ["Usernames, passwords, and credit card numbers", "Only images", "Only audio files", "Only documents"],
correct: "1",
image: ''
},
60: {
text: "Phishing attempts to obtain access credentials by doing what?",
options: ["Disguising as a trustworthy entity", "Formating hard disks", "Installing RAM", "Upgrading CPU"],
correct: "1",
image: ''
},
61: {
text: "Phishing often directs users to enter information at what?",
options: ["A fake website resembling a legitimate site", "A government portal", "A banking ATM", "A hardware shop"],
correct: "1",
image: ''
},
62: {
text: "A spoofing attack occurs when someone gains advantage by doing what?",
options: ["Falsifying data to represent as another", "Deleting cache", "Scanning QR codes", "Updating drivers"],
correct: "1",
image: ''
},
63: {
text: "Pharming redirects website traffic to what?",
options: ["Another fake site", "A social media page", "A download manager", "A search engine"],
correct: "1",
image: ''
},
64: {
text: "Pharming can be conducted by changing what file on a victim’s computer?",
options: ["Hosts file", "Registry file", "Kernel file", "Driver file"],
correct: "1",
image: ''
},
65: {
text: "Pharming can exploit vulnerabilities in what server software?",
options: ["DNS server software", "Mail server software", "Game server software", "Printer server software"],
correct: "1",
image: ''
},
66: {
text: "DNS servers are responsible for resolving Internet names into what?",
options: ["Real IP addresses", "Domain owners", "MAC IDs", "Browser versions"],
correct: "1",
image: ''
},
67: {
text: "Users of which websites are more prone to pharming attacks?",
options: ["Online banking and e-commerce websites", "Gaming websites", "Music streaming sites", "Offline portals"],
correct: "1",
image: ''
},
68: {
text: "What is the primary function of anti-virus software?",
options: ["To prevent, search for, detect, and remove malicious software", "To provide cloud storage", "To improve computer graphics", "To increase processor speed"],
correct: "1",
image: ""
},

69: {
text: "Firewall is a network security system that monitors and controls which type of activity?",
options: ["Incoming and outgoing network traffic", "Only hardware failures", "Only user login attempts", "External device connections"],
correct: "1",
image: ""
},

70: {
text: "Authorization refers to which of the following functions?",
options: ["Specifying access rights to resources", "Encrypting stored data", "Installing device drivers", "Scanning system files for errors"],
correct: "1",
image: ""
},

71: {
text: "Authentication is mainly concerned with which process?",
options: ["Confirming the truth of an attribute or identity", "Designing user interfaces", "Compressing large files", "Creating backup archives"],
correct: "1",
image: ""
},

72: {
text: "A person who uses expertise to access other people’s computers illegally is called a:",
options: ["Hacker", "Developer", "Operator", "Designer"],
correct: "1",
image: ""
},

73: {
text: "A zombie computer refers to a system that has been:",
options: ["Compromised and used to perform malicious tasks remotely", "Optimized for gaming performance", "Backed up to a cloud server", "Upgraded with new hardware"],
correct: "1",
image: ""
},

74: {
text: "What does the term 'breach' signify in computer security?",
options: ["Successful exploitation of a vulnerability by a hacker", "Routine system update", "Shutdown of a device", "Installation of new applications"],
correct: "1",
image: ""
},

75: {
text: "A bot or botnet allows an attacker to:",
options: ["Take remote control of infected computers", "Speed up processor cycles", "Improve display resolution", "Encrypt system files automatically"],
correct: "1",
image: ""
},

76: {
text: "Spam refers to which type of communication?",
options: ["Unwanted or unsolicited promotional emails", "Encrypted confidential messages", "Internal company memos", "Voice calls over internet"],
correct: "1",
image: ""
},

77: {
text: "What is the purpose of encryption?",
options: ["To convert readable data into an encoded form accessible only with a decryption key", "To compress large files", "To optimize storage devices", "To increase internet speed"],
correct: "1",
image: ""
}


};

