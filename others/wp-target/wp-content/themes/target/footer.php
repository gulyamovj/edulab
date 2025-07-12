  <footer class="footer">
      <div class="footer__inner">
        <ul class="footer__navigation">
          <li><a href="tel:+998917084224">+998 (91) 708-4224</a></li>
          <li><a href="https://www.instagram.com/target.design.studio/" target="_blank">Instagram</a></li>
          <li><a href="mailto:vomaylug@gmail.com">Отправить email</a></li>
        </ul>
      </div>
    </footer>
  </div>

  <!-- The Modal -->
  <div id="myModal" class="modal">
    <!-- Modal content -->
    <div class="modal-content">
      <div class="modal-content__wrapper">
        <div class="modal__head">
          <h4>Оставьте контактные данные</h4>
          <span class="close">&times;</span>
        </div>

        <div class="modal__body">
          <form method="POST" id="contactForm">
            <div class="user-info user-name">
              <label for="user-name">Имя</label>
              <input id="user-name" name="user_name" type="text" maxlength="50" pattern="[A-Za-zА-Яа-яЁё\s\-']{2,50}" placeholder="Ваше имя" required>
            </div>

            <div class="user-info user-contact">
              <label for="user-contact">Номер телефона</label>
              <input id="user-contact" name="user_contact" type="tel" maxlength="15" pattern="\+?[0-9]{9,15}" inputmode="tel" placeholder="+998901234567" required  >
            </div>

            <button id="submitBtn" type="submit" class="button">Отправить</button>
          </form>
        </div>

      </div>
    </div>
  </div>

  <script src="/js/app.js"></script>
  <?php wp_footer();?>
</body>

</html>