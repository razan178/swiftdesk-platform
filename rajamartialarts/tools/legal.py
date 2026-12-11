# Footer / policy pages. Plain content only: facts come from the dojo's own details (address, phone, fees, timings).
# Terms marked [CONFIRM] in docs are the owner's business decisions; they are written as sensible defaults.
UPDATED = "1 December 2026"
NAME = "Raja's Martial Arts &amp; Fitness Gym"

def sec(title, *paras, items=None):
    out = f"<h2>{title}</h2>" + "".join(f"<p>{p}</p>" for p in paras)
    if items: out += "<ul>" + "".join(f"<li>{i}</li>" for i in items) + "</ul>"
    return out

def legal(eyebrow, h1, lede, body):
    return f'''
<section class="legal-hero"><div class="wrap">
  <p class="eyebrow">{eyebrow}</p>
  <h1>{h1}</h1>
  <p class="lede">{lede}</p>
  <p class="legal-date">Last updated: {UPDATED}</p>
</div></section>
<section class="sec"><div class="wrap legal"><article>{body}</article>
<aside class="legal-nav card"><h3>Policies</h3><ul>
<li><a href="privacy.html">Privacy Policy</a></li><li><a href="terms.html">Terms &amp; Conditions</a></li>
<li><a href="refund-policy.html">Refund &amp; Cancellation</a></li><li><a href="services-policy.html">Services Policy</a></li>
<li><a href="contact.html">Contact Us</a></li><li><a href="biography.html">About Us</a></li></ul></aside></div></section>
'''

CONTACT_LINE = ('Questions? Message us on <a data-wa="Assalam o Alaikum! I have a question about your policies." href="#">WhatsApp</a> '
                'or visit us at the dojo. See <a href="contact.html">Contact Us</a> for our address and phone number.')

privacy = legal("Privacy Policy", "Your <span class=\"red\">privacy</span>",
  f"How {NAME} collects, uses and protects the personal details of students and parents.",
  sec("Who we are", f"{NAME} is a Kyokushin karate, self defence and fitness academy at Civic Center, Bahria Town, Islamabad, Pakistan, led by Shihan Raja Khalid Mehmood Janjua.") +
  sec("What we collect", "We collect only what we need to run classes and take payments:", items=[
    "Student and parent details you give us: name, phone number, age, the course you want and any health or injury notes you choose to share.",
    "Trial and enquiry forms: the details you type into the form, and the messages you send us on WhatsApp.",
    "Payment details: the payer's name and phone number, what was paid for, the amount and the payment reference. If you pay by bank transfer you may upload a receipt (image or PDF).",
    "Basic technical data such as browser type, used to keep the website working and secure."]) +
  sec("What we do not collect", "We never see or store your card number, mobile-wallet PIN, bank password or Easypaisa / JazzCash account PIN. Card and wallet payments happen on the payment provider's own secure page.") +
  sec("How we use it", items=[
    "To enrol you, schedule classes, record belt gradings and keep fee records.",
    "To confirm payments and answer questions about them.",
    "To contact you about your classes, trial bookings and fee reminders.",
    "To keep the website and our payment system secure and to prevent fraud."]) +
  sec("Who sees it", "Only the dojo's authorised staff and administrators. We share payment details with the payment provider (for example Easypaisa or JazzCash) or our bank only as needed to complete or confirm a payment. We do not sell your information or use it for third-party advertising. We may disclose information if the law requires it.") +
  sec("Storage and security", "Records are stored in a protected online database that visitors to this website cannot read. Payment receipts are kept in private storage. Access is limited to signed-in administrators, and changes to payments are logged.") +
  sec("Children", "Many of our students are children. Their details are collected from, and managed by, a parent or guardian. Parents can ask us at any time to see, correct or delete their child's information.") +
  sec("How long we keep it", "We keep student and payment records for as long as the student is enrolled and afterwards for the period needed for our accounts and the law. Enquiry messages that do not lead to enrolment are deleted after a reasonable time.") +
  sec("Your choices", "You can ask us to see, correct or delete your information, or to stop contacting you, by messaging us. Some payment records must be kept for accounting reasons.") +
  sec("Changes", "If we change this policy we will update the date at the top of this page.") +
  sec("Contact", CONTACT_LINE))

terms = legal("Terms &amp; Conditions", "Terms &amp; <span class=\"red\">Conditions</span>",
  "The rules for joining classes, training safely and paying fees at the dojo.",
  sec("Using this website and joining the dojo", f"By enrolling at, or paying fees to, {NAME} you agree to these terms. Please read them with our <a href=\"refund-policy.html\">Refund &amp; Cancellation Policy</a>.") +
  sec("Admission", items=[
    "Everyone is welcome to a free trial class before joining.",
    "Admission is a one-time fee, paid when you join. Monthly fees, family rates and the gi (uniform) are listed on the <a href=\"courses.html\">Courses &amp; Fees</a> page.",
    "Students under 18 must be enrolled by a parent or guardian, who is responsible for the student's fees and conduct."]) +
  sec("Fees", items=[
    "Fees are charged in Pakistani rupees (PKR). Monthly fees are due for each month you are enrolled.",
    "You can pay by Easypaisa, JazzCash or bank transfer when those options are shown on the <a href=\"pay.html\">Pay Fees</a> page, or in person at the dojo.",
    "An online payment counts only after it is confirmed with the payment provider or, for bank transfers, after we check our bank account. A screenshot alone is not a confirmed payment.",
    "We may change our prices. A change applies from the next month and is announced in advance."]) +
  sec("Health and safety", "Kyokushin is a full-contact martial art and carries a risk of injury. By training you confirm that you are fit to train and will tell your instructor about any injury, medical condition or pregnancy. Follow the instructor's directions, train with control, and wear the required protective gear when told to.") +
  sec("Conduct and dojo etiquette", items=[
    "Show respect to instructors, seniors and fellow students. Say \"Osu\", bow when entering and leaving the dojo, and arrive on time.",
    "Keep your gi clean, nails short and remove jewellery before training.",
    "Bullying, fighting outside of instructed sparring, abuse and misuse of techniques are not tolerated and can lead to removal without refund of the current month.",
    "Mobile phones are kept away during class."]) +
  sec("Belt tests", "Belt gradings are decided by Shihan Raja and the examining instructors. Eligibility depends on attendance, effort and skill, not on payment alone.") +
  sec("Photos and videos", "We may take photos and videos in class and at events for the dojo's website and social media. If you do not want yourself or your child to appear, tell us in writing and we will not use them.") +
  sec("Our right to change or end membership", "We may change class timings, instructors and rules when needed, and may suspend or end a membership for serious or repeated breach of these terms.") +
  sec("Liability", "To the extent the law allows, the dojo is not liable for injuries or loss caused by a student's failure to follow instructions or to disclose a medical condition, or for loss of personal belongings left at the dojo.") +
  sec("Governing law", "These terms are governed by the laws of Pakistan. Any dispute will first be discussed with the dojo management.") +
  sec("Contact", CONTACT_LINE))

refund = legal("Refund &amp; Cancellation Policy", "Refunds &amp; <span class=\"red\">cancellation</span>",
  "When fees can be refunded and how to cancel your membership.",
  sec("Free trial", "Your first trial class is free. There is nothing to refund and no obligation to join.") +
  sec("Admission fee", "The one-time admission fee covers registration and setting you up as a student. It is <b>non-refundable</b> once the student has attended a class.") +
  sec("Monthly fees", items=[
    "Monthly fees are paid in advance for the calendar month.",
    "If you cancel before the month starts, you can ask for a refund of that month's fee.",
    "Once a month has started, the fee for that month is not refundable. If you cancel mid-month you may train until the end of that month.",
    "If the dojo cancels or cannot provide classes for a long period, we will refund or credit the unused part of the month."]) +
  sec("Gi (uniform) and other items", "Items that have been issued or custom-ordered, such as the gi, are not refundable unless they are faulty, in which case we will exchange them."
      ) +
  sec("Personal training", "Personal (1-on-1) training is booked by appointment. Please give at least 24 hours' notice to change a session. Sessions missed without notice are counted as taken. Unused paid sessions can be refunded if you cancel before they begin.") +
  sec("How to cancel", "Tell us by <a data-wa=\"Assalam o Alaikum! I would like to cancel my membership.\" href=\"#\">WhatsApp</a> or in person. Cancellation takes effect from the end of the current month unless you tell us before it starts.") +
  sec("Duplicate or wrong online payments", "If you were charged twice, or paid the wrong amount, contact us with your payment reference (it starts with RMA). We will check it and refund the extra amount to the account you paid from, usually within 7 to 10 working days.") +
  sec("How refunds are paid", "Refunds go back to the method you paid with (Easypaisa, JazzCash, bank account) or are paid in cash at the dojo. Gateway refunds can take a few working days to reach you.") +
  sec("Contact", CONTACT_LINE))

services = legal("Services Policy", "Our <span class=\"red\">services</span>",
  "What we teach, who it is for and how our classes work.",
  sec("What we offer", f"{NAME} teaches:", items=[
    "<b>Kyokushin Karate</b> — the full I.K.O So-Kyokushin syllabus (kihon, kata and kumite) with regular belt gradings from white to black.",
    "<b>Self Defence</b> — practical techniques, awareness and escapes for teens and adults.",
    "<b>Weight Loss and fitness</b> — karate conditioning, circuits and strength work.",
    "<b>Mental health and focus</b> — meditation (mokuso), breathing and discipline training.",
    "<b>Kickboxing and boxing</b> — striking classes.",
    "<b>Kids' classes</b>, <b>women's classes</b> and <b>family memberships</b>.",
    "<b>Personal training</b> (1-on-1) by appointment."]) +
  sec("Who can join", "Children, teenagers, women and men of all fitness levels, from complete beginners to experienced fighters. Classes are grouped (for example women only, kids and teens, and mixed). See the class timetable on the <a href=\"index.html#schedule\">home page</a>.") +
  sec("Where", "Civic Center, Bahria Town, Islamabad, Pakistan. See <a href=\"contact.html\">Contact Us</a> for directions.") +
  sec("Instructors", "Classes are taught by our Shihans and Senseis. Meet them on the <a href=\"instructors.html\">Instructors</a> page. We may change the instructor of a class when needed.") +
  sec("Fees", "Current prices are on the <a href=\"courses.html\">Courses &amp; Fees</a> page. Prices are in PKR and may change with notice.") +
  sec("Class schedule and holidays", "Timings are on our home page. We may close or reschedule classes for public holidays, events or weather, and will tell students on WhatsApp.") +
  sec("What we don't do", "We do not provide medical advice or treatment. Our weight-loss and fitness guidance is general coaching, not a substitute for your doctor. Results depend on each student's effort and health.") +
  sec("Contact", CONTACT_LINE))

contact = f'''
<section class="legal-hero"><div class="wrap">
  <p class="eyebrow">Contact us</p>
  <h1>Get in <span class="red">touch</span></h1>
  <p class="lede">Visit the dojo, call us or message us on WhatsApp. We reply as soon as we can.</p>
</div></section>
<section class="sec"><div class="wrap contact-grid">
  <div class="card contact-card"><h3>Raja's Martial Arts &amp; Fitness Gym</h3>
    <ul class="contact-list">
      <li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Zm0-9a3 3 0 1 1 0-6 3 3 0 0 1 0 6Z"/></svg><span><b>Address</b><br><span data-bind="address">Civic Center, Bahria Town, Islamabad, Pakistan</span></span></li>
      <li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11 11 0 0 0 3.5.55 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.2.2 2.4.55 3.5a1 1 0 0 1-.25 1Z"/></svg><span><b>Phone / WhatsApp</b><br><a data-wa="Assalam o Alaikum! I'd like to know more about classes." href="#" data-bind="phone">WhatsApp us</a></span></li>
      <li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm9 7L4 7v1.5l8 5 8-5V7l-8 5Z"/></svg><span><b>Email</b><br><a data-bind="email" href="#">—</a></span></li>
      <li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm1 5v5.4l4 2.3-.8 1.3-4.7-2.7V7H13Z"/></svg><span><b>Class timings</b><br>Female class 10:00 am – 12:30 pm · Kids &amp; teens 4:00 – 6:00 pm · Mixed 6:00 – 8:00 pm · Kickboxing &amp; boxing 9:00 – 10:30 pm · Personal training by appointment. See the <a href="index.html#schedule">full schedule</a>.</span></li>
    </ul>
    <div class="contact-cta"><a class="btn btn--red" data-wa="Assalam o Alaikum! I'd like to book a free trial class." href="#">Message on WhatsApp</a>
    <a class="btn btn--line" data-directions href="https://www.google.com/maps/search/?api=1&amp;query=Raja+Martial+Arts+Civic+Center+Bahria+Town+Islamabad" target="_blank" rel="noopener">Get directions</a></div>
  </div>
  <div class="card contact-card"><h3>Quick links</h3>
    <a class="wa-qr" data-wa="Assalam o Alaikum! I'd like to know more about classes." href="#" aria-label="Chat with us on WhatsApp"><img src="assets/img/whatsapp-qr.svg" width="132" height="132" alt="WhatsApp QR code — scan to chat with Raja's Martial Arts"><span><b>Scan to chat on WhatsApp</b><small>Point your phone camera here, or tap to open the chat</small></span></a>

    <ul class="legal-links"><li><a href="index.html#trial">Book a free trial class</a></li><li><a href="courses.html">Courses &amp; fees</a></li><li><a href="pay.html">Pay your fees online</a></li>
    <li><a href="privacy.html">Privacy Policy</a></li><li><a href="terms.html">Terms &amp; Conditions</a></li><li><a href="refund-policy.html">Refund &amp; Cancellation Policy</a></li><li><a href="services-policy.html">Services Policy</a></li></ul>
    <p class="legal-date" style="margin-top:18px">For payment questions, keep your payment reference (it starts with RMA) ready.</p></div>
</div></section>
'''
