
$(document).ready(function(){
	var questionStatue=0;
	$('.questionbox').click(function(){
		// alert(666);
		$(this).children('label').css('font-size','45px');
		$(this).children('label').css('transform','translateY(-100px)');
		$(this).children('input').css('border-bottom','1px solid black');
		$('.questionbox').mouseout(function(){
			if($(this).children('label').value ==''){
				$(this).children('label').css('font-size','105px');
				$(this).children('label').css('transform','translateY(0px)');
				$(this).children('label').css('border-bottom','none');
			}
		})
	})
	$("#next1").click(function(){
		$('#one-question').css('z-index','-999');
		$('#question2').css('z-index','0');
		$('#answer2').css('z-index','0');
		$('#next1').css('z-index','-999');
	})
	$("#next2").click(function(){
		// 	alert(666)
		$('#two-question').css('z-index','-999');
		$('#question2').css('z-index','-999');
		$('#answer2').css('z-index','-999');
		$('#question3').css('z-index','0');
		$('#next3').css('z-index','0');
		$('#answer3').css('z-index','0');
		$('#next2').css('z-index','-999');
	})
})