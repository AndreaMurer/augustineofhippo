// Modulo contatti: indirizzo del programma Google (script.google.com) che manda il messaggio allo studio e il ringraziamento a chi scrive.
// Finche' e' vuoto, "Invia" apre il programma di posta di chi scrive.
const POSTA='https://script.google.com/macros/s/AKfycbzaS8VKN12gO9gwJ6D3pU427Dm93N7nq_ludrjro27BgYY3YWVr3AZH73aNBSw0MrWxUg/exec';
const ESITO={
it:{ok:'Abbiamo ricevuto il vostro messaggio, grazie. Vi contatteremo al più presto.',at:'Invio in corso…',no:'Il messaggio non è partito. Riprovate, oppure scriveteci a info@augustineofhippo.it.'},
en:{ok:'We received your message, thank you. We will contact you as soon as possible.',at:'Sending…',no:'Your message was not sent. Please try again, or write to info@augustineofhippo.it.'}};
