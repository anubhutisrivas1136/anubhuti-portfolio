import React from 'react';
import { createRoot } from 'react-dom/client';
import { FaGithub, FaLinkedinIn, FaEnvelope, FaArrowRight, FaDownload, FaPython, FaHtml5, FaCss3Alt, FaJsSquare, FaGitAlt, FaGraduationCap, FaTrophy, FaCode, FaBars, FaTimes, FaExternalLinkAlt } from 'react-icons/fa';
import { SiCplusplus, SiC, SiMysql, SiLeetcode, SiGeeksforgeeks, SiArduino, SiProteus } from 'react-icons/si';
import './index.css';

const A='/assets/';

const skills=[
  ['C++',SiCplusplus],['C',SiC],['Python',FaPython],['HTML',FaHtml5],['CSS',FaCss3Alt],['JavaScript',FaJsSquare],['SQL',SiMysql],['LeetCode',SiLeetcode],['Git',FaGitAlt],['GitHub',FaGithub],['GeeksforGeeks',SiGeeksforgeeks]
];

const projects=[
 {title:'School Management System',desc:'A basic system to manage and organize student and school-related information, including student records and academic information.',tech:[['Python',FaPython],['File Handling',FaCode],['MySQL',SiMysql]],image:'project-school.svg'},
 {title:'KBC Quiz Game',desc:'A console-based quiz game inspired by Kaun Banega Crorepati with multiple-choice questions, answer validation, score progression and game flow.',tech:[['Python',FaPython],['Loops',FaCode],['Conditional Statements',FaCode],['Functions',FaCode]],image:'project-kbc.svg'},
 {title:'Automatic Irrigation System',desc:'An electronics-based system that monitors soil moisture and automatically controls a water pump to reduce water wastage and manual irrigation.',tech:[['Arduino Uno',SiArduino],['C++',SiCplusplus],['Soil Moisture Sensor',FaCode],['Relay Module',FaCode],['Water Pump',FaCode],['Proteus',SiProteus]],image:'project-irrigation.svg'},
 {title:'Employee Attendance System',desc:'A basic system to record and manage employee attendance, maintaining attendance information systematically for easier tracking.',tech:[['Python',FaPython],['File Handling',FaCode],['MySQL',SiMysql]],image:'project-employee.svg'}
];

const certificates=[
 {title:'C Programming',issuer:'NeoColab',image:'c-programming.png',pdf:'c-programming.pdf'},
 {title:'Building Positive Attitude',issuer:'Tech Veda',image:'positive-attitude.png',pdf:'positive-attitude.pdf'},
 {title:'Introduction to Artificial Intelligence',issuer:'Infosys Springboard',image:'ai-ml.png',pdf:'ai-ml.pdf'},
 {title:'Introduction to Python',issuer:'Saylor Academy',image:'python.png',pdf:'python.pdf'},
 {title:'Large Language Models (LLM)',issuer:'Currently Learning',image:null,pdf:null}
];

const nav=[['About Me','about'],['Skills','skills'],['Projects','projects'],['Certifications','certifications'],['Education','education'],['Achievements','achievements'],['Contact','contact']];

function scrollToId(id){document.getElementById(id)?.scrollIntoView({behavior:'smooth',block:'start'});}
function SectionTitle({icon:Icon,children}){return <div className="section-title"><Icon/><h2>{children}</h2><span/></div>}

function App(){
 const [menu,setMenu]=React.useState(false);
 return <div className="app">
  <header className="nav-wrap">
   <nav className="nav container">
    <button className="brand" onClick={()=>scrollToId('about')}><span>A</span> Anubhuti<span className="dot">.</span></button>
    <div className={`nav-links ${menu?'open':''}`}>{nav.map(([label,id])=><button key={id} onClick={()=>{scrollToId(id);setMenu(false)}}>{label}</button>)}<a className="resume-btn" href={`${A}Anubhuti_Srivastava_CV.docx`} download>Resume <FaDownload/></a></div>
    <button className="menu-btn" onClick={()=>setMenu(!menu)} aria-label="Toggle menu">{menu?<FaTimes/>:<FaBars/>}</button>
   </nav>
  </header>

  <main>
   <section id="about" className="hero section container">
    <div className="hero-copy">
     <p className="eyebrow">ABOUT ME</p>
     <h1>Hi, I'm<br/><strong>Anubhuti <em>Srivastava</em></strong></h1>
     <h3>Aspiring AI/ML Engineer</h3>
     <p className="lead">CSE student at Lovely Professional University with a passion for problem solving, building innovative projects and exploring the world of artificial intelligence.</p>
     <div className="hero-actions"><button className="primary" onClick={()=>scrollToId('contact')}>Get In Touch <FaArrowRight/></button><a className="outline" href={`${A}Anubhuti_Srivastava_CV.docx`} download>Download Resume <FaDownload/></a></div>
     <div className="socials"><a href="https://github.com/anubhutisrivas1136" target="_blank" rel="noreferrer"><FaGithub/></a><a href="https://www.linkedin.com/in/anubhuti-srivastava-735040398" target="_blank" rel="noreferrer"><FaLinkedinIn/></a><a href="mailto:anubhutisrivas1136@gmail.com"><FaEnvelope/></a></div>
    </div>
    <div className="hero-art"><div className="orb"><span>A</span></div><div className="spark s1"/><div className="spark s2"/><div className="spark s3"/></div>
   </section>

   <section id="skills" className="section container"><SectionTitle icon={FaCode}>Skills & Technologies</SectionTitle><div className="skill-grid">{skills.map(([name,Icon])=><div className="skill-card" key={name}><Icon/><span>{name}</span></div>)}</div></section>

   <section id="projects" className="section container"><SectionTitle icon={FaCode}>Projects</SectionTitle><div className="project-grid">{projects.map(p=><article className="project-card" key={p.title}><div className={`project-art ${p.image.replace('.svg','')}`}><img src={`${A}${p.image}`} alt=""/></div><div className="project-body"><h3>{p.title}</h3><p>{p.desc}</p><h4>Technologies Used:</h4><div className="tech-list">{p.tech.map(([name,Icon])=><span key={name} title={name}><Icon/><small>{name}</small></span>)}</div></div></article>)}</div></section>

   <section id="certifications" className="section container"><SectionTitle icon={FaGraduationCap}>Certifications</SectionTitle><div className="cert-grid">{certificates.map(c=><article className="cert-card" key={c.title}>{c.image?<a href={`${A}${c.pdf}`} target="_blank" rel="noreferrer" className="cert-image"><img src={`${A}${c.image}`} alt={`${c.title} certificate`}/><span><FaExternalLinkAlt/> Open</span></a>:<div className="cert-image ongoing"><div className="llm-icon">LLM</div><span>Currently Learning</span></div>}<h3>{c.title}</h3><p>{c.issuer}</p>{!c.image&&<small className="status">In Progress</small>}</article>)}</div></section>

   <section id="education" className="section container"><SectionTitle icon={FaGraduationCap}>Education</SectionTitle><div className="education-grid"><article className="edu-card"><div className="edu-icon">LPU</div><div><p className="muted">University</p><h3>Lovely Professional University</h3><p>Bachelor of Technology — Computer Science and Engineering</p><div className="badges"><b>2025 – 2029</b><b>CGPA: 8.31 / 10</b></div></div></article><article className="edu-card"><div className="edu-icon">ECPS</div><div><p className="muted">School Education</p><h3>Ewing Christian Public School</h3><div className="school-scores"><span>10th <b>90%</b></span><span>12th <b>85%</b></span></div></div></article></div></section>

   <section id="achievements" className="section container"><SectionTitle icon={FaTrophy}>Achievements</SectionTitle><div className="achievement-card"><div className="trophy"><FaTrophy/></div><div><h3>100+ Coding Problems Solved</h3><p>Consistently practicing programming and problem solving across online coding platforms including LeetCode and GeeksforGeeks.</p><div className="achievement-links"><a href="https://leetcode.com/" target="_blank" rel="noreferrer"><SiLeetcode/> LeetCode</a><a href="https://www.geeksforgeeks.org/" target="_blank" rel="noreferrer"><SiGeeksforgeeks/> GeeksforGeeks</a></div></div></div></section>

   <section id="contact" className="section container"><SectionTitle icon={FaEnvelope}>Contact Me</SectionTitle><div className="contact-grid"><div className="contact-copy"><h3>Let's connect and build something amazing together!</h3><a href="mailto:anubhutisrivas1136@gmail.com"><FaEnvelope/> anubhutisrivas1136@gmail.com</a><a href="https://www.linkedin.com/in/anubhuti-srivastava-735040398" target="_blank" rel="noreferrer"><FaLinkedinIn/> linkedin.com/in/anubhuti-srivastava-735040398</a><a href="https://github.com/anubhutisrivas1136" target="_blank" rel="noreferrer"><FaGithub/> github.com/anubhutisrivas1136</a></div><form onSubmit={e=>{e.preventDefault();window.location.href=`mailto:anubhutisrivas1136@gmail.com?subject=Portfolio Contact&body=${encodeURIComponent(e.currentTarget.message.value)}`}}><input name="name" placeholder="Your Name" required/><input name="email" type="email" placeholder="Your Email" required/><textarea name="message" placeholder="Your Message" rows="5" required/><button className="primary" type="submit">Send Message <FaArrowRight/></button></form></div></section>
  </main>
  <footer>© {new Date().getFullYear()} Anubhuti Srivastava. All rights reserved.<button onClick={()=>scrollToId('about')} aria-label="Back to top">↑</button></footer>
 </div>
}
createRoot(document.getElementById('root')).render(<App/>);
