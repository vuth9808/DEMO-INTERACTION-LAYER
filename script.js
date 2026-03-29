/**
 * Interaction Layer — script.js
 * Requires jQuery 3.x
 * ─────────────────────────────────────────────
 * 1. Click Interaction  — DOM manipulation
 * 2. Form Validation    — client-side validation
 * 3. AJAX Demo          — jQuery $.ajax / $.get
 * ─────────────────────────────────────────────
 */

$(document).ready(function () {

    /* ═══════════════════════════════════════════
       SECTION 1 — Click Interaction
    ═══════════════════════════════════════════ */
  
    const clickMessages = [
      {
        tag:  'Tô Hoàng Vũ (Leader)',
        text: 'MSSV: 056205009808'
      },
      {
        tag:  'Nguyễn Đăng Khôi',
        text: 'MSSV: 083205010571'
      },
      {
        tag:  'Chế Trần Tuấn Anh',
        text: 'MSSV: 068206013263'
      },      {
        tag:  'Lê Huỳnh Bình An',
        text: 'MSSV: 077206002831'
      },
    ];
  
    let clickIndex = 0;
    let clickCount = 0;
  
    $('#change-btn').on('click', function () {
      const $box  = $('#dynamic-content');
      const $text = $('#click-text');
      const next  = clickMessages[clickIndex % clickMessages.length];
  
      // Animate out
      $box.addClass('animating');
  
      setTimeout(function () {
        // Swap content
        $box.find('.content-tag').text(next.tag);
        $text.text(next.text);
  
        // Animate in
        $box.css({ opacity: 0, transform: 'translateY(6px)' });
        $box.removeClass('animating');
        $box.animate({ opacity: 1 }, 300);
        $box.css('transform', 'translateY(0)');
  
        clickIndex++;
      }, 180);
  
      // Update counter
      clickCount++;
      $('#click-count').text(clickCount).css({ color: 'var(--amber)' });
      setTimeout(() => $('#click-count').css({ color: 'var(--teal)' }), 400);
    });
  
  
    /* ═══════════════════════════════════════════
       SECTION 2 — Form Validation
    ═══════════════════════════════════════════ */
  
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
    /**
     * Validate a single field.
     * @param {string} fieldId  — input element id
     * @param {string} errorId  — error span id
     * @param {Function} rule   — returns error message string or ''
     */
    function validateField(fieldId, errorId, rule) {
      const $input = $('#' + fieldId);
      const $error = $('#' + errorId);
      const $status = $input.siblings('.input-status');
      const val = $input.val().trim();
      const msg = rule(val);
  
      if (msg) {
        $input.removeClass('success').addClass('error');
        $error.text(msg);
        $status.text('✕').css('color', '#f87171');
        return false;
      } else {
        $input.removeClass('error').addClass('success');
        $error.text('');
        $status.text('✓').css('color', '#4ade80');
        return true;
      }
    }
  
    // Live validation on blur
    $('#input-name').on('blur', function () {
      validateField('input-name', 'error-name', (v) => {
        if (!v)           return 'Vui lòng nhập họ và tên.';
        if (v.length < 2) return 'Họ tên phải có ít nhất 2 ký tự.';
        return '';
      });
    });
  
    $('#input-email').on('blur', function () {
      validateField('input-email', 'error-email', (v) => {
        if (!v)                return 'Vui lòng nhập địa chỉ email.';
        if (!emailRegex.test(v)) return 'Địa chỉ email không hợp lệ.';
        return '';
      });
    });
  
    // Clear error on focus
    $('.form-input').on('focus', function () {
      $(this).removeClass('error success');
      $(this).siblings('.input-status').text('');
      const groupId = $(this).attr('id').replace('input-', 'error-');
      $('#' + groupId).text('');
      $('#form-message').fadeOut(150);
    });
  
    // Submit
    $('#submit-btn').on('click', function () {
      const $msg = $('#form-message');
  
      const nameValid = validateField('input-name', 'error-name', (v) => {
        if (!v)           return 'Vui lòng nhập họ và tên.';
        if (v.length < 2) return 'Họ tên phải có ít nhất 2 ký tự.';
        return '';
      });
  
      const emailValid = validateField('input-email', 'error-email', (v) => {
        if (!v)                return 'Vui lòng nhập địa chỉ email.';
        if (!emailRegex.test(v)) return 'Địa chỉ email không hợp lệ.';
        return '';
      });
  
      if (nameValid && emailValid) {
        const name = $('#input-name').val().trim();
        $msg
          .removeClass('error')
          .addClass('success')
          .html('🎉 Chào mừng, <strong>' + $('<span>').text(name).html() + '</strong>! Form của bạn đã được xác thực thành công.')
          .hide()
          .fadeIn(300);
  
        // Simulate reset after success
        setTimeout(function () {
          $('#input-name, #input-email').val('').removeClass('success error');
          $('.input-status').text('');
          $msg.fadeOut(400);
        }, 4000);
  
      } else {
        $msg
          .removeClass('success')
          .addClass('error')
          .html('⚠ Vui lòng sửa các lỗi bên trên trước khi gửi.')
          .hide()
          .fadeIn(300);
      }
    });
  
  
    /* ═══════════════════════════════════════════
       SECTION 3 — jQuery AJAX Demo
    ═══════════════════════════════════════════ */
  
    let ajaxLoaded = false;
  
    $('#load-btn').on('click', function () {
      if (ajaxLoaded) return;
  
      const $btn    = $(this);
      const $status = $('#ajax-status');
      const $resetBtn = $('#reset-ajax-btn');
  
      // Loading state
      $btn.addClass('loading');
      $('#load-btn-text').text('Đang tải…');
  
      // Hiển thị skeleton loader
      $status.html(`
        <div class="ajax-skeleton">
          <div class="skel-line"></div>
          <div class="skel-line"></div>
          <div class="skel-line"></div>
          <div class="skel-line"></div>
        </div>
      `);
  
      // jQuery AJAX request
      $.ajax({
        url:      'data.txt',
        method:   'GET',
        dataType: 'text',
        success: function (response) {
          ajaxLoaded = true;
  
          // Render data card
          $status.html(`
            <div class="ajax-data-card">
              <div class="ajax-data-header">
                <div class="ajax-dot"></div>
                <span>Dữ liệu đã tải — data.txt</span>
              </div>
              <pre class="ajax-data-content">${$('<div>').text(response).html()}</pre>
            </div>
          `);
  
          // Cập nhật trạng thái nút
          $btn.removeClass('loading').prop('disabled', true).css('opacity', '0.45');
          $('#load-btn-text').text('Đã tải');
          $resetBtn.show().fadeIn(200);
        },
        error: function (xhr) {
          const code = xhr.status || '—';
          $status.html(`
            <div class="status-idle" style="border-color:rgba(248,113,113,0.3);">
              <div class="idle-icon" style="animation:none;">✕</div>
              <p style="color:#f87171;">Yêu cầu thất bại (HTTP ${code}). Hãy đảm bảo <code>data.txt</code> nằm cùng thư mục.</p>
            </div>
          `);
          $btn.removeClass('loading');
          $('#load-btn-text').text('Thử lại');
        }
      });
    });
  
    // Reset AJAX section
    $('#reset-ajax-btn').on('click', function () {
      ajaxLoaded = false;
      const $btn = $('#load-btn');
  
      $('#ajax-status').html(`
        <div class="status-idle">
          <div class="idle-icon">⬡</div>
          <p>Chưa có dữ liệu. Nhấn nút bên dưới để gửi yêu cầu.</p>
        </div>
      `);
  
      $btn.removeClass('loading').prop('disabled', false).css('opacity', '1');
      $('#load-btn-text').text('Tải Dữ Liệu');
      $(this).hide();
    });
  
  });