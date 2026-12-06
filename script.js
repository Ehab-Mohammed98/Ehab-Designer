<!-- 1. أزرار الفلترة أعلى شبكة المشاريع -->
<div class="filter-bar" role="group" aria-label="Filter projects">
  <button class="filter-btn active" data-filter="all">All Projects</button>
  <button class="filter-btn" data-filter="web">Web Design</button>
  <button class="filter-btn" data-filter="graphic">Graphic Design</button>
</div>

<!-- 2. مثال لتحديد التصنيف على كل بطاقة مشروع -->
<article class="card project-card" data-category="graphic">
  <img src="images/business-card.jpg" alt="Business card design for Examination Announcement" loading="lazy" />
  <div class="card-body">
    <span class="tag">Print Design</span>
    <h3>Business Card Design</h3>
    <p>Announcement of Examinations</p>
    <button type="button" class="card-link preview-btn">Preview Project →</button>
  </div>
</article>

<!-- 3. نافذة معاينة المشروع (تُوضع قبل نهاية body) -->
<dialog id="projectModal" class="modal">
  <div class="modal-content">
    <button type="button" class="modal-close" aria-label="Close modal">×</button>
    <img id="modalImg" src="" alt="" />
    <div class="modal-info">
      <span id="modalTag" class="tag"></span>
      <h3 id="modalTitle"></h3>
      <p id="modalDesc"></p>
      <a href="#contact" id="modalOrderBtn" class="btn btn-primary">Request Similar Design</a>
    </div>
  </div>
</dialog>

<!-- 4. نافذة طلب خدمة سريع -->
<dialog id="requestModal" class="modal">
  <form id="requestForm" class="modal-content form-box">
    <button type="button" class="modal-close" aria-label="Close form">×</button>
    <h3>Start a New Project</h3>
    <p class="text-muted">Fill in the details to send your request directly via WhatsApp.</p>
    
    <label>
      Your Name
      <input type="text" id="clientName" required placeholder="Enter your name" />
    </label>

    <label>
      Service Type
      <select id="serviceType">
        <option value="Website Design & Development">Website Design & Development</option>
        <option value="Brand Identity & Logo">Brand Identity & Logo</option>
        <option value="Social Media & Print Design">Social Media & Print Design</option>
      </select>
    </label>

    <label>
      Project Brief
      <textarea id="projectNotes" rows="3" required placeholder="Briefly describe your project..."></textarea>
    </label>

    <button type="submit" class="btn btn-primary">Send via WhatsApp</button>
  </form>
</dialog>

<script src="script.js" defer></script>
