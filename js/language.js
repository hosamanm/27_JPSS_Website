// ===============================
// JEEVANA PRAGATHI SEVA SAMSTE
// LANGUAGE SYSTEM
// ===============================


// AUTO LOAD LANGUAGE

window.onload=function(){

let lang=localStorage.getItem("language");

if(lang=="kn")
setKannada();
else
setEnglish();

}


// SET ENGLISH

function setEnglish(){

localStorage.setItem("language","en");

applyLanguage(en);

}


// SET KANNADA

function setKannada(){

localStorage.setItem("language","kn");

applyLanguage(kn);

}


// APPLY LANGUAGE

function applyLanguage(langMap){

for (var key in langMap){

let element=document.getElementById(key);

if(element){

element.innerHTML=langMap[key];

}

}

}



// ================= ENGLISH =================

var en={

app_title:'JEEVANA PRAGATHI SEVA SAMSTE',

ngo_title:'Jeevana Pragathi Seva Samste',

ngo_tagline:'Serving Humanity • Empowering Communities',

home:'Home',

about_us:'About Us',

our_programs:'Programs',

gallery:'Gallery',

donate:'Donate',

volunteer:'Volunteer',

reports_and_certificates:'Reports',

news:'News',

contact:'Contact',

apply_now:'Apply Now',

donate_now:'Donate Now',

change_language:'Change Language',


ngo_heading:
'JEEVANA PRAGATHI SEVA SAMSTE',

home_intro_title:
'Welcome to Jeevana Pragathi Seva Samste',

about_ngo_overview:
'Jeevana Pragathi Seva Samste is a registered social service organization established in 2006 at Jalligeri in Gadag District. We work for education women empowerment and social development.',

home_intro_text:
'We support poor children women and elderly people through education programs awareness activities and skill development training.',



impact_programs:'Programs Conducted',

impact_beneficiaries:'Beneficiaries Supported',

impact_service:'Years of Social Service',



home_mission_title:'Our Mission',

home_mission_1:'Promote education',

home_mission_2:'Girl child education',

home_mission_3:'Health awareness',

home_mission_4:'Women empowerment',

home_mission_5:'Support poor families',

home_mission_6:'Government schemes guidance',



home_vision_title:'Our Vision',

home_vision_1:'Educated society',

home_vision_2:'Equal opportunity',

home_vision_3:'Women empowerment',

home_vision_4:'Social awareness',

home_vision_5:'Better future',



home_gov_title:'Government Schemes',

res_gov_1:'Education scholarship schemes',

res_gov_2:'Women self help schemes',

res_gov_3:'Skill development schemes',

res_gov_4:'Old age pension schemes',

res_gov_5:'Health insurance schemes',



home_training_title:'Training Programs',

res_tra_1:'Computer training',

res_tra_2:'Women skill training',

res_tra_3:'Financial awareness',

res_tra_4:'Self employment guidance',

res_tra_5:'Personality development',



home_awareness_title:'Awareness Programs',

res_art_1:'Education awareness',

res_art_2:'Women empowerment',

res_art_3:'Child marriage prevention',

res_art_4:'Health awareness',

res_art_5:'Social harmony',



home_faq_title:'Frequently Asked Questions',

home_faq_q1:'Who can benefit?',

home_faq_a1:'Poor families and students',

home_faq_q2:'Are programs free?',

home_faq_a2:'Most programs are free',

home_faq_q3:'How to join?',

home_faq_a3:'Contact us',

home_faq_q4:'Government guidance?',

home_faq_a4:'Yes available',



home_campaign_title:'Our Campaigns',

home_campaign_1:'Education Campaign',

home_campaign_2:'Girl Child Education',

home_campaign_3:'Stop Child Marriage',

home_campaign_4:'Health Awareness',

home_campaign_5:'Village Development',



home_volunteer_title:'Volunteer With Us',

home_volunteer_text:'Join us for social service.',



home_donate_title:'Support Our Cause',

home_donate_text:'Your donation helps poor families.',



footer_address_1:'Jalligeri',

footer_address_2:'Shirahatti',

footer_address_3:'Gadag',

footer_address_4:'Karnataka',

footer_created:'Created By Manjunath Kalakappa Hosamani',

about_extra_text_1:
'Jeevana Pragathi Seva Samste works in rural Karnataka supporting education social awareness and community development programs.',

about_extra_text_2:
'The organization conducts education support programs health camps women empowerment training and government scheme awareness programs for rural communities.',


about_activity_title:
'Our Activities',

about_activity_1:
'Education support programs for poor students',

about_activity_2:
'Women empowerment and skill training',

about_activity_3:
'Health and hygiene awareness camps',

about_activity_4:
'Government scheme awareness programs',

about_activity_5:
'Village development activities',

about_activity_6:
'Social awareness programs',



about_objectives_title:
'Our Objectives',

about_objective_1:
'Improve education among poor communities',

about_objective_2:
'Promote women empowerment',

about_objective_3:
'Support elderly people',

about_objective_4:
'Create social awareness',

about_objective_5:
'Support rural development',



about_established:
'Established : 2006',

about_district:
'District : Gadag Karnataka',

about_why_title:'Why Choose Our NGO',

about_why_1:'More than 15 years of social service experience.',

about_why_2:'Working directly with rural communities.',

about_why_3:'Transparent and trustworthy organization.',

about_why_4:'Focused on education and empowerment.',


about_beneficiaries_title:'Who We Support',

about_beneficiaries_1:'Poor and underprivileged children',

about_beneficiaries_2:'Women and self-help groups',

about_beneficiaries_3:'Elderly persons',

about_beneficiaries_4:'Economically weaker families',


about_future_title:'Future Plans',

about_future_1:'Expand education support programs',

about_future_2:'Increase women skill training programs',

about_future_3:'Organize more health camps',

about_future_4:'Support more villages',

app_title:'JEEVANA PRAGATHI SEVA SAMSTE',

ngo_title:'Jeevana Pragathi Seva Samste',

ngo_tagline:'Serving Humanity • Empowering Communities',

home:'Home',
about_us:'About Us',
our_programs:'Programs',
gallery:'Gallery',
donate:'Donate',
volunteer:'Volunteer',
reports_and_certificates:'Reports',
news:'News',
contact:'Contact',

change_language:'Change Language',

language_english:'English',
language_kannada:'Kannada',

created_by:'Created By Manjunath Kalakappa Hosamani',

footer_address_1:'Jalligeri',
footer_address_2:'Shirahatti',
footer_address_3:'Gadag',
footer_address_4:'Karnataka',



about_ngo_overview:

'Jeevana Pragathi Seva Samste, established in 2006 at Jalligeri Gadag Karnataka, is a registered non-profit social service organization working for education, women empowerment and community development. The organization supports underprivileged children women and elderly persons through education programs awareness activities and social service.',


about_our_mission:'Our Mission',

about_mission_content:

'Promote education among SC/ST children.\n\nSupport girl child education.\n\nPrevent child marriage through awareness.\n\nSupport poor families and elderly persons.\n\nEmpower women through skill training.\n\nPromote social service and development.',


about_our_vision:'Our Vision',

about_vision_content:

'Build an educated society.\n\nEqual opportunity for all.\n\nEmpowered women.\n\nSocial awareness.\n\nBetter future for communities.',


about_governing_body:'Governing Body / Team',

about_team_member_1_name:'Smt Duragavva H Harijan',

about_team_member_1_title:'President & Founder',

about_team_member_2_name:'Smt Ningavva S Naduvinamani',

about_team_member_2_title:'Vice President',

about_team_member_3_name:'Smt Shobha D Harijan',

about_team_member_3_title:'General Secretary',


about_registration_details:'Registration Details',

about_reg_no:'Registration No',

about_12a_cert:'12A Certificate',

about_80g_cert:'80G Certificate',

about_csr_cert:'CSR Certified',

about_cert_available:'Available',

about_csr_certified_yes:'Yes',


language_english:'English',

language_kannada:'Kannada'

};




// ================= KANNADA =================


var kn={

app_title:'ಜೀವನ ಪ್ರಗತಿ ಸೇವಾ ಸಂಸ್ಥೆ',

ngo_title:'ಜೀವನ ಪ್ರಗತಿ ಸೇವಾ ಸಂಸ್ಥೆ',

ngo_tagline:'ಮಾನವೀಯತೆಗೆ ಸೇವೆ',

home:'ಮುಖಪುಟ',

about_us:'ನಮ್ಮ ಬಗ್ಗೆ',

our_programs:'ಕಾರ್ಯಕ್ರಮಗಳು',

gallery:'ಗ್ಯಾಲರಿ',

donate:'ದೇಣಿಗೆ',

volunteer:'ಸ್ವಯಂಸೇವಕ',

reports_and_certificates:'ವರದಿಗಳು',

news:'ಸುದ್ದಿ',

contact:'ಸಂಪರ್ಕ',

apply_now:'ಅರ್ಜಿಸಲ್ಲಿಸಿ',

donate_now:'ದೇಣಿಗೆ ನೀಡಿ',

change_language:'ಭಾಷೆ ಬದಲಾಯಿಸಿ',


ngo_heading:'ಜೀವನ ಪ್ರಗತಿ ಸೇವಾ ಸಂಸ್ಥೆ',

home_intro_title:'ಸ್ವಾಗತ',

about_ngo_overview:
'ಜೀವನ ಪ್ರಗತಿ ಸೇವಾ ಸಂಸ್ಥೆ ಸಮಾಜ ಸೇವಾ ಸಂಸ್ಥೆಯಾಗಿದೆ.',

home_intro_text:
'ನಾವು ಶಿಕ್ಷಣ ಮತ್ತು ಸಮಾಜ ಸೇವೆ ಮಾಡುತ್ತೇವೆ.',



impact_programs:'ಕಾರ್ಯಕ್ರಮಗಳು',

impact_beneficiaries:'ಲಾಭಾರ್ಥಿಗಳು',

impact_service:'ಸೇವೆಯ ವರ್ಷಗಳು',



home_mission_title:'ಧ್ಯೇಯ',

home_mission_1:'ಶಿಕ್ಷಣ',

home_mission_2:'ಹೆಣ್ಣು ಮಕ್ಕಳು',

home_mission_3:'ಆರೋಗ್ಯ',

home_mission_4:'ಮಹಿಳೆ',

home_mission_5:'ಬಡವರು',

home_mission_6:'ಸರ್ಕಾರಿ ಯೋಜನೆ',



home_vision_title:'ದೃಷ್ಟಿ',

home_vision_1:'ಶಿಕ್ಷಣ',

home_vision_2:'ಅವಕಾಶ',

home_vision_3:'ಮಹಿಳೆ',

home_vision_4:'ಜಾಗೃತಿ',

home_vision_5:'ಭವಿಷ್ಯ',



home_gov_title:'ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು',

res_gov_1:'ಶಿಕ್ಷಣ ಯೋಜನೆಗಳು',

res_gov_2:'ಮಹಿಳಾ ಯೋಜನೆಗಳು',

res_gov_3:'ಉದ್ಯೋಗ ಯೋಜನೆಗಳು',

res_gov_4:'ವೃದ್ಧಾಪ್ಯ ವೇತನ',

res_gov_5:'ಆರೋಗ್ಯ ಯೋಜನೆಗಳು',



home_training_title:'ತರಬೇತಿ',

res_tra_1:'ಕಂಪ್ಯೂಟರ್ ತರಬೇತಿ',

res_tra_2:'ಮಹಿಳಾ ತರಬೇತಿ',

res_tra_3:'ಹಣಕಾಸು ಜಾಗೃತಿ',

res_tra_4:'ಸ್ವಯಂ ಉದ್ಯೋಗ',

res_tra_5:'ವ್ಯಕ್ತಿತ್ವ ತರಬೇತಿ',



home_awareness_title:'ಜಾಗೃತಿ',

res_art_1:'ಶಿಕ್ಷಣ ಜಾಗೃತಿ',

res_art_2:'ಮಹಿಳಾ ಜಾಗೃತಿ',

res_art_3:'ಬಾಲ್ಯ ವಿವಾಹ ತಡೆ',

res_art_4:'ಆರೋಗ್ಯ ಜಾಗೃತಿ',

res_art_5:'ಸಾಮಾಜಿಕ ಜಾಗೃತಿ',



home_faq_title:'ಪ್ರಶ್ನೆಗಳು',

home_faq_q1:'ಯಾರು ಪ್ರಯೋಜನ?',

home_faq_a1:'ಬಡ ಕುಟುಂಬಗಳು',

home_faq_q2:'ಉಚಿತವೇ?',

home_faq_a2:'ಹೌದು',

home_faq_q3:'ಹೇಗೆ ಸೇರಬೇಕು?',

home_faq_a3:'ಸಂಪರ್ಕಿಸಿ',

home_faq_q4:'ಸರ್ಕಾರಿ ಮಾರ್ಗದರ್ಶನ?',

home_faq_a4:'ಹೌದು',



home_campaign_title:'ಅಭಿಯಾನ',

home_campaign_1:'ಶಿಕ್ಷಣ',

home_campaign_2:'ಹೆಣ್ಣು ಮಕ್ಕಳು',

home_campaign_3:'ಬಾಲ್ಯ ವಿವಾಹ',

home_campaign_4:'ಆರೋಗ್ಯ',

home_campaign_5:'ಗ್ರಾಮ',



home_volunteer_title:'ಸ್ವಯಂಸೇವಕ',

home_volunteer_text:'ನಮ್ಮೊಂದಿಗೆ ಸೇರಿ.',



home_donate_title:'ದೇಣಿಗೆ',

home_donate_text:'ಸಹಾಯ ಮಾಡಿ.',



footer_address_1:'ಜಲ್ಲಿಗೇರಿ',

footer_address_2:'ಶಿರಹಟ್ಟಿ',

footer_address_3:'ಗದಗ',

footer_address_4:'ಕರ್ನಾಟಕ',

footer_created:'Created By Manjunath Kalakappa Hosamani',

about_extra_text_1:
'ಜೀವನ ಪ್ರಗತಿ ಸೇವಾ ಸಂಸ್ಥೆಯು ಗ್ರಾಮೀಣ ಪ್ರದೇಶಗಳಲ್ಲಿ ಸಮಾಜ ಸೇವೆ ಮಾಡುತ್ತದೆ.',

about_extra_text_2:
'ಸಂಸ್ಥೆಯು ಶಿಕ್ಷಣ ಆರೋಗ್ಯ ಮಹಿಳಾ ಸಬಲೀಕರಣ ಕಾರ್ಯಕ್ರಮಗಳನ್ನು ನಡೆಸುತ್ತದೆ.',


about_activity_title:
'ನಮ್ಮ ಚಟುವಟಿಕೆಗಳು',

about_activity_1:
'ಬಡ ಮಕ್ಕಳಿಗೆ ಶಿಕ್ಷಣ ಸಹಾಯ',

about_activity_2:
'ಮಹಿಳಾ ತರಬೇತಿ',

about_activity_3:
'ಆರೋಗ್ಯ ಶಿಬಿರಗಳು',

about_activity_4:
'ಸರ್ಕಾರಿ ಯೋಜನೆ ಜಾಗೃತಿ',

about_activity_5:
'ಗ್ರಾಮಾಭಿವೃದ್ಧಿ',

about_activity_6:
'ಸಾಮಾಜಿಕ ಜಾಗೃತಿ',



about_objectives_title:
'ನಮ್ಮ ಉದ್ದೇಶಗಳು',

about_objective_1:
'ಶಿಕ್ಷಣ ಅಭಿವೃದ್ಧಿ',

about_objective_2:
'ಮಹಿಳಾ ಸಬಲೀಕರಣ',

about_objective_3:
'ವೃದ್ಧರಿಗೆ ಸಹಾಯ',

about_objective_4:
'ಸಾಮಾಜಿಕ ಜಾಗೃತಿ',

about_objective_5:
'ಗ್ರಾಮ ಅಭಿವೃದ್ಧಿ',



about_established:
'ಸ್ಥಾಪನೆ : 2006',

about_district:
'ಜಿಲ್ಲೆ : ಗದಗ ಕರ್ನಾಟಕ',

about_why_title:'ನಮ್ಮ ಸಂಸ್ಥೆಯನ್ನು ಯಾಕೆ ಆಯ್ಕೆ ಮಾಡಬೇಕು',

about_why_1:'15 ವರ್ಷಗಳ ಸಮಾಜ ಸೇವಾ ಅನುಭವ.',

about_why_2:'ಗ್ರಾಮೀಣ ಪ್ರದೇಶಗಳಲ್ಲಿ ಸೇವೆ.',

about_why_3:'ನಂಬಿಕಸ್ಥ ಸಂಸ್ಥೆ.',

about_why_4:'ಶಿಕ್ಷಣ ಮತ್ತು ಸಬಲೀಕರಣ.',


about_beneficiaries_title:'ನಾವು ಸಹಾಯ ಮಾಡುವವರು',

about_beneficiaries_1:'ಬಡ ಮಕ್ಕಳು',

about_beneficiaries_2:'ಮಹಿಳೆಯರು',

about_beneficiaries_3:'ವೃದ್ಧರು',

about_beneficiaries_4:'ಬಡ ಕುಟುಂಬಗಳು',


about_future_title:'ಭವಿಷ್ಯದ ಯೋಜನೆಗಳು',

about_future_1:'ಹೆಚ್ಚು ಶಿಕ್ಷಣ ಕಾರ್ಯಕ್ರಮಗಳು',

about_future_2:'ಮಹಿಳಾ ತರಬೇತಿ',

about_future_3:'ಆರೋಗ್ಯ ಶಿಬಿರಗಳು',

about_future_4:'ಹೆಚ್ಚು ಗ್ರಾಮಗಳಿಗೆ ಸೇವೆ',

app_title:'ಜೀವನ ಪ್ರಗತಿ ಸೇವಾ ಸಂಸ್ಥೆ',

ngo_title:'ಜೀವನ ಪ್ರಗತಿ ಸೇವಾ ಸಂಸ್ಥೆ',

ngo_tagline:'ಮಾನವೀಯತೆಗೆ ಸೇವೆ • ಸಮುದಾಯ ಸಬಲೀಕರಣ',

home:'ಮುಖಪುಟ',
about_us:'ನಮ್ಮ ಬಗ್ಗೆ',
our_programs:'ಕಾರ್ಯಕ್ರಮಗಳು',
gallery:'ಗ್ಯಾಲರಿ',
donate:'ದೇಣಿಗೆ',
volunteer:'ಸ್ವಯಂಸೇವಕ',
reports_and_certificates:'ವರದಿಗಳು',
news:'ಸುದ್ದಿ',
contact:'ಸಂಪರ್ಕ',

change_language:'ಭಾಷೆ ಬದಲಾಯಿಸಿ',

language_english:'English',
language_kannada:'ಕನ್ನಡ',

created_by:'Created By Manjunath Kalakappa Hosamani',

footer_address_1:'ಜಲ್ಲಿಗೇರಿ',
footer_address_2:'ಶಿರಹಟ್ಟಿ',
footer_address_3:'ಗದಗ',
footer_address_4:'ಕರ್ನಾಟಕ',



about_ngo_overview:

'ಜೀವನ ಪ್ರಗತಿ ಸೇವಾ ಸಂಸ್ಥೆಯು 2006ರಲ್ಲಿ ಸ್ಥಾಪಿತವಾದ ಸಮಾಜ ಸೇವಾ ಸಂಸ್ಥೆಯಾಗಿದೆ. ನಮ್ಮ ಸಂಸ್ಥೆ ಶಿಕ್ಷಣ ಮಹಿಳಾ ಸಬಲೀಕರಣ ಮತ್ತು ಸಮಾಜ ಅಭಿವೃದ್ಧಿಗಾಗಿ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತಿದೆ.',


about_our_mission:'ನಮ್ಮ ಧ್ಯೇಯ',

about_mission_content:

'SC/ST ಮಕ್ಕಳಿಗೆ ಶಿಕ್ಷಣ ಉತ್ತೇಜನ.\n\nಹೆಣ್ಣು ಮಕ್ಕಳ ಶಿಕ್ಷಣ ಪ್ರೋತ್ಸಾಹ.\n\nಬಾಲ್ಯ ವಿವಾಹ ತಡೆ.\n\nಬಡವರಿಗೆ ಸಹಾಯ.\n\nಮಹಿಳಾ ಸಬಲೀಕರಣ.\n\nಸಮಾಜ ಸೇವೆ.',


about_our_vision:'ನಮ್ಮ ದೃಷ್ಟಿ',

about_vision_content:

'ಶಿಕ್ಷಿತ ಸಮಾಜ.\n\nಸಮಾನ ಅವಕಾಶ.\n\nಮಹಿಳಾ ಸಬಲೀಕರಣ.\n\nಸಾಮಾಜಿಕ ಜಾಗೃತಿ.\n\nಉತ್ತಮ ಭವಿಷ್ಯ.',


about_governing_body:'ಆಡಳಿತ ಮಂಡಳಿ',

about_team_member_1_name:'ಶ್ರೀಮತಿ ದುರ್ಗವ್ವ ಎಚ್ ಹರಿಜನ',

about_team_member_1_title:'ಅಧ್ಯಕ್ಷರು',

about_team_member_2_name:'ಶ್ರೀಮತಿ ನಿಂಗವ್ವ ಎಸ್ ನಡುವಿನಮನಿ',

about_team_member_2_title:'ಉಪಾಧ್ಯಕ್ಷರು',

about_team_member_3_name:'ಶ್ರೀಮತಿ ಶೋಭಾ ಡಿ ಹರಿಜನ',

about_team_member_3_title:'ಕಾರ್ಯದರ್ಶಿ',


about_registration_details:'ನೋಂದಣಿ ವಿವರಗಳು',

about_reg_no:'ನೋಂದಣಿ ಸಂಖ್ಯೆ',

about_12a_cert:'12A ಪ್ರಮಾಣಪತ್ರ',

about_80g_cert:'80G ಪ್ರಮಾಣಪತ್ರ',

about_csr_cert:'CSR ಪ್ರಮಾಣಿತ',

about_cert_available:'ಲಭ್ಯವಿದೆ',

about_csr_certified_yes:'ಹೌದು',

language_english:'English',

language_kannada:'ಕನ್ನಡ'

};