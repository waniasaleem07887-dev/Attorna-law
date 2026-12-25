$(document).ready(function () {

    $('.filters button').click(function () {
        var filter = $(this).data('filter');

        $('.filters button').removeClass('active');
        $(this).addClass('active');

        if (filter == 'all') {
            $('.item').show();
        } else {
            $('.item').hide();
            $('.' + filter).show();
        }
    });

});