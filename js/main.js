(function () {
  var form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var data = new FormData(form);
    var name = data.get('name') || '';
    var org = data.get('organisation') || '';
    var email = data.get('email') || '';
    var message = data.get('message') || '';

    var subject = encodeURIComponent('EquiCore Enquiry from ' + name + (org ? ' – ' + org : ''));
    var body = encodeURIComponent('Name: ' + name + '\nOrganisation: ' + org + '\nEmail: ' + email + '\n\nMessage:\n' + message);

    window.location.href = 'mailto:hello@vikasgupta.world?subject=' + subject + '&body=' + body;

    var status = document.getElementById('form-status');
    if (status) {
      form.hidden = true;
      status.hidden = false;
      status.setAttribute('tabindex', '-1');
      status.focus();
    }
  });
})();
