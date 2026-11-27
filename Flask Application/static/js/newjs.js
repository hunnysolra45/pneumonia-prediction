$(document).ready(function () {
    $('.image-section').hide();
    $('.loader').hide();
    $('#result').hide();

    function readURL(input) {
        if (input.files && input.files[0]) {
            var reader = new FileReader();
            reader.onload = function (e) {
                $('#imagePreview').attr('src', e.target.result);
            };
            reader.readAsDataURL(input.files[0]);
        }
    }

    $("#imageUpload").change(function () {
        $('.image-section').show();
        $('#btn-predict').show();
        $('#result').text('').hide().removeClass('res-good res-bad');
        readURL(this);
    });

    $('#btn-predict').click(function () {
        var form_data = new FormData($('#upload-file')[0]);
        $(this).hide();
        $('.loader').show();

        $.ajax({
            type: 'POST',
            url: '/predict',
            data: form_data,
            contentType: false,
            cache: false,
            processData: false,
            async: true,
            success: function (data) {
                $('.loader').hide();
                var text = String(data.result);
                var lower = text.toLowerCase();
                var isGood = /normal|not|no pneumonia|healthy/.test(lower);

                var html = (isGood ? '✅ ' : '⚠️ ') + text;
                var m = text.match(/(\d+(\.\d+)?)\s*%/);
                if (m) {
                    html += '<div class="bar"><div class="bar-fill" style="width:' + m[1] + '%"></div></div>';
                }

                $('#result')
                    .removeClass('res-good res-bad')
                    .addClass(isGood ? 'res-good' : 'res-bad')
                    .html(html)
                    .fadeIn(600);
                $('#btn-predict').show().text('Predict again');
            },
            error: function () {
                $('.loader').hide();
                $('#btn-predict').show();
                $('#result').removeClass('res-good').addClass('res-bad')
                    .text('Something went wrong. Please try again.').fadeIn(600);
            }
        });
    });
});