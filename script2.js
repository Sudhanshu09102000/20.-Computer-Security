const explanations = {
1: {
text: "Computer security is the protection of computer systems from theft or damage to hardware, software, or electronic data and from disruption or misdirection of services. These measures safeguard all digital components.",
image: ""
},
2: {
text: "Computer security is also known as cyber-security or IT security. These terms are commonly used interchangeably in the field of information protection.",
image: ""
},
3: {
text: "Internet security is a branch of computer security related to the Internet, browser security, and the World Wide Web. It focuses on rules and measures to prevent online attacks.",
image: ""
},
4: {
text: "The Internet represents an insecure channel for exchanging information, leading to risks like intrusion or fraud. This insecurity increases vulnerability to attacks.",
image: ""
},
5: {
text: "Phishing, online viruses, Trojans, and worms are listed risks on the Internet. These are common threats targeting users in the online environment.",
image: ""
},
6: {
text: "Encryption and engineering from the ground up are used to protect data transfer. These methods ensure confidentiality and integrity of transmitted information.",
image: ""
},
7: {
text: "A cyber-attack exploits computer systems and networks. These attacks target vulnerabilities to cause damage or unauthorized access.",
image: ""
},
8: {
text: "Cyber-attacks use malicious code to alter computer code, logic, or data leading to cybercrimes such as information or identity theft. Such crimes impact digital safety.",
image: ""
},
9: {
text: "Attacks can be classified into categories including web-based attacks. These classifications help in understanding threat types.",
image: ""
},
10: {
text: "Web-based attacks occur on websites or web applications. These platforms are frequently targeted due to user interaction.",
image: ""
},
11: {
text: "Injection attacks involve injecting data into a web application to manipulate it and fetch information. This manipulation exploits application vulnerabilities.",
image: ""
},
12: {
text: "Examples of injection attacks include SQL injection, code injection, log injection, and XML injection. These exploit input handling weaknesses.",
image: ""
},
13: {
text: "DNS spoofing introduces data into a DNS resolver’s cache causing incorrect IP returns. It misdirects user traffic to malicious destinations.",
image: ""
},
14: {
text: "DNS spoofing causes the name server to return an incorrect IP address, diverting traffic to an attacker’s computer. This leads to serious security risks.",
image: ""
},
15: {
text: "Session hijacking is a security attack on a user session over a protected network. It targets session controls used by applications.",
image: ""
},
16: {
text: "By stealing cookies created by web applications, attackers gain access to user data. Cookies store session details required for authentication.",
image: ""
},
17: {
text: "Phishing attempts to steal sensitive information such as login credentials and credit card numbers by masquerading as trustworthy entities. It is a major social engineering threat.",
image: ""
},
18: {
text: "Brute force attacks use trial and error by generating many guesses to obtain actual data. This method is often used to crack password systems.",
image: ""
},
19: {
text: "Brute force attacks aim to obtain passwords and personal identification numbers. This makes systems vulnerable if weak passwords are used.",
image: ""
},
20: {
text: "Denial-of-service attacks make a server or network resource unavailable by overwhelming it with traffic. This disrupts normal functioning.",
image: ""
},
21: {
text: "A DoS attack uses one system and one internet connection to attack a server. It differs from DDoS which uses multiple systems.",
image: ""
},
22: {
text: "Volume-based attacks aim to saturate bandwidth and are measured in bits per second. These attacks overload network capacity.",
image: ""
},
23: {
text: "Protocol attacks consume actual server resources and are measured in packets. They target weaknesses in network protocols.",
image: ""
},
24: {
text: "Application layer attacks aim to crash the web server and are measured in requests per second. They exploit vulnerabilities in application processing.",
image: ""
},
25: {
text: "Dictionary attacks use a list of commonly used passwords to obtain original passwords. They are effective against weak credential setups.",
image: ""
},
26: {
text: "URL interpretation attacks modify URL parts to access unauthorized web pages. This exploits insufficient access controls.",
image: ""
},
27: {
text: "File inclusion attacks give attackers access to unauthorized or essential files on a web server. They exploit include/require functions.",
image: ""
},
28: {
text: "Man-in-the-middle attacks intercept connections between client and server allowing attackers to read, insert, and modify data. This breaks communication integrity.",
image: ""
},
29: {
text: "System-based attacks are intended to compromise a computer or a computer network. These attacks target system-level components and infrastructure.",
image: ""
},
30: {
text: "A computer virus replicates itself by modifying other computer programs and inserting its own code. This allows the virus to spread within the system.",
image: ""
},
31: {
text: "When replication succeeds, the affected areas are said to be infected with a computer virus. Infection indicates malicious modification of files.",
image: ""
},
32: {
text: "A virus can be spread by opening an email attachment. Email is one of the most common distribution methods for malware.",
image: ""
},
33: {
text: "A virus can spread by clicking on an executable file. Executables often contain embedded malicious code.",
image: ""
},
34: {
text: "Viruses can spread by visiting an infected website or advertisement. Malicious scripts can load automatically on compromised pages.",
image: ""
},
35: {
text: "A virus can spread through infected removable storage devices such as USB drives. Portable drives are common malware carriers.",
image: ""
},
36: {
text: "Once a virus has infected the host, it can corrupt or delete data. These actions compromise data integrity and availability.",
image: ""
},
37: {
text: "In the worst case, a virus can delete everything on the hard disk. This results in complete data loss.",
image: ""
},
38: {
text: "The purpose of a virus is to disrupt the operation of the computer or program. These disruptions can vary from minor to severe.",
image: ""
},
39: {
text: "Ripper, Stuxnet, Petya, WannaCry, Code Red, Melissa, Sasser, Zeus, Mydoom, CryptoLocker, and Flashback are examples of viruses. These are known for large-scale attacks.",
image: ""
},
40: {
text: "A computer worm is a malicious self-replicating program that affects software and hardware functions. Worms spread rapidly across systems.",
image: ""
},
41: {
text: "Before widespread networks, worms were spread through infected storage media like floppy diskettes. These devices transferred malware between computers.",
image: ""
},
42: {
text: "USB drives remain a common vector for computer worms. They carry executable malware files into new systems.",
image: ""
},
43: {
text: "Computer worms are self-replicating programs that spread with no human intervention after they are started. Their automation enables fast spread.",
image: ""
},
44: {
text: "Viruses require user action to spread to other programs or systems. Actions like opening files initiate infection.",
image: ""
},
45: {
text: "A Trojan horse is malware that misleads users about its true intent. The deceptive appearance hides harmful functions.",
image: ""
},
46: {
text: "Trojans generally spread through social engineering, such as deceptive email attachments or fake advertisements. These tricks manipulate human behavior.",
image: ""
},
47: {
text: "Trojans may allow attackers to access personal information like banking details and passwords. Such access leads to identity theft.",
image: ""
},
48: {
text: "Ransomware attacks are often carried out using a Trojan. The Trojan installs and activates the malware payload.",
image: ""
},
49: {
text: "Trojans can create backdoors to give malicious users system access. Backdoors bypass authentication mechanisms.",
image: ""
},
50: {
text: "Unlike viruses and worms, Trojans do not inject themselves into other files or self-propagate. They rely on deception, not replication.",
image: ""
},
51: {
text: "Malware is software used to disrupt operations, gather sensitive information, or gain access to systems. It includes viruses, worms, Trojans, and more.",
image: ""
},
52: {
text: "Malware may appear as executable code, scripts, active content, or other software. Its form varies depending on its purpose.",
image: ""
},
53: {
text: "Ransomware infects and takes control of a system to extort money. It often encrypts data until ransom is paid.",
image: ""
},
54: {
text: "Spyware infiltrates a device, stealing internet usage data and sensitive information. It works silently in the background.",
image: ""
},
55: {
text: "Spyware can be installed by opening a malicious email attachment or through software that contains a hidden installer. These methods exploit user trust.",
image: ""
},
56: {
text: "Adware generates revenue by automatically displaying online advertisements. It often appears during installation or use of software.",
image: ""
},
57: {
text: "Adware may generate revenue on a pay-per-click basis when users click ads. This incentivizes excessive advertisement display.",
image: ""
},
58: {
text: "A keylogger stores all keystrokes typed on a computer. This captures sensitive information typed by the user.",
image: ""
},
59: {
text: "Keyloggers record personal information such as usernames, passwords, credit card numbers, and personal documents. This leads to privacy breaches.",
image: ""
},
60: {
text: "Phishing attempts to obtain access credentials by disguising the attacker as a trustworthy entity. It is a major social engineering method.",
image: ""
},
61: {
text: "Phishing often directs users to enter information at a fake website resembling the legitimate site. This steals confidential data.",
image: ""
},
62: {
text: "Spoofing involves falsifying data to represent oneself as another person or program. This enables unauthorized access.",
image: ""
},
63: {
text: "Pharming redirects traffic from a legitimate website to a fake one. This leads to credential theft.",
image: ""
},
64: {
text: "Pharming can be conducted by modifying the hosts file on a victim’s computer. The file determines domain name resolution.",
image: ""
},
65: {
text: "Pharming can exploit vulnerabilities in DNS server software. This allows large-scale redirection attacks.",
image: ""
},
66: {
text: "DNS servers resolve Internet names into their real IP addresses. This conversion enables browsing.",
image: ""
},
67: {
text: "Users of online banking and e-commerce websites are more prone to pharming attacks. These sites hold valuable financial information.",
image: ""
},

68: {
text: "Anti-virus software is a program or set of programs designed to prevent, search for, detect, and remove software viruses and other malicious software like worms, trojans, and adware. These tools help protect systems from infection and ensure secure operation.",
image: ""
},

69: {
text: "A firewall is a network security system that monitors and controls incoming and outgoing network traffic based on predetermined security rules. Firewalls help block unauthorized access while permitting legitimate communication.",
image: ""
},

70: {
text: "Authorization is the function of specifying access rights to resources related to information security and access control. It defines an access policy determining what resources a user is allowed to use.",
image: ""
},

71: {
text: "Authentication is the act of confirming the truth of an attribute or identity. It may involve validating identity documents, verifying website certificates, or ensuring a product matches its labeling. It verifies at least one form of identification.",
image: ""
},

72: {
text: "A hacker is a person who uses his or her expertise to gain access to other people’s computers to obtain information illegally or cause damage. Hackers exploit system weaknesses for unauthorized purposes.",
image: ""
},

73: {
text: "A zombie is a computer connected to the Internet that has been compromised by a hacker, virus, or trojan horse and can be used to perform malicious tasks under remote direction. These are controlled without the user’s knowledge.",
image: ""
},

74: {
text: "A breach is the moment a hacker successfully exploits a vulnerability in a computer or device and gains access to its files and network. It marks the point at which unauthorized access occurs.",
image: ""
},

75: {
text: "A bot or botnet is a type of software application or script that performs tasks on command, allowing an attacker to take complete remote control of infected computers. A collection of these systems forms a botnet controlled by a bot-herder.",
image: ""
},

76: {
text: "Spam refers to unwanted emails or unsolicited promotional mail. These messages are typically mass-distributed and may contain advertisements, scams, or harmful links.",
image: ""
},

77: {
text: "Encryption is the method by which plaintext or any type of data is converted from a readable form into an encoded version that can be decoded only with a decryption key. It ensures data security, especially for end-to-end protection during transmission.",
image: ""
}


};