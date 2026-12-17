$(document).ready(function(){
function checkIfBoxHasText(boxId) {
    var box = document.getElementById(boxId);
    if (box === null) {
        console.log("Element with the specified ID does not exist.");
    } else {
        var text = box.textContent || box.innerText; // 使用innerText作为备选方案，以兼容某些浏览器
        if (text.trim() === "") {
        } else {
			jump();
        }
    }
}

	$('#home').css('overflow','hidden');
	const video = document.getElementById("backvideo");
	const audio = document.getElementById("audioback");
	const audioc = document.getElementById("audiocilun");
	audio.volume=0.5;
	setTimeout(function(){
		jump();
	},32250)
	
	function jump(){
		$('#home').css('overflow','');
		audio.play();
		$('#jump').css('z-index','-1');
		$('#videoback-box').css('opacity','0');
		video.currentTime=33.26;
		audio.currentTime=0;
		setTimeout(function(){
			$('#home').css('overflow','');
			$('#videoback-box').css('z-index','-1');
		},1000)
	}

	checkIfBoxHasText('shouchang-text');
	$('#jump').click(function(){
		jump();
	})
	$(document).keypress(function (even) {
	   if (even.which == 13) {
			jump()
		  }
	})
	function changeImage(Statue){
		var Imagelist=['../img/home/鹿蜀.png','../img/home/陆吾.png','../img/home/人龙.png','../img/home/诸键.png','../img/home/窃脂.png','../img/home/猼訑.png','../img/home/絜钩.png','../img/home/九尾狐.png','../img/home/狸力.png','../img/home/当扈.png','../img/home/穷奇.png','../img/home/长乘.png',]
		return Imagelist[Statue];
	}
	function changeText(Statue){
		var Imagelist=['鹿蜀','陆吾','人龙','诸键','窃脂','溥池','契钩','九尾狐','狸力','当扈','穷奇','长乘',]
		return Imagelist[Statue];
	}
	function changeText1(Statue){
		var Imagelist=['鹿蜀，兽名。《山海经·南山经》:“阳之山，有兽焉，其状如马而白首，其文如虎而赤尾，其音如谣，其名曰鹿蜀，佩之宜子孙。”郭璞注:“佩谓带其皮毛。','陆吾，即肩吾，是中国古代神话传说中的昆仑山神明。据《山海经·西山经》记载：“西南四百里，曰昆仑之丘，是实惟帝之下都，神陆吾司之。其神状虎身而九尾，人面而虎爪；是神也，司天之九部及帝之囿时。”郭璞注： “即肩吾也。庄周曰‘肩吾得之，以处大山’也。”陆吾神掌管这“帝之下都”，还兼管“天之九部”。','凡东山之首，自木敕螙之山以至于竹山，凡十二山，三千六百里。其神状皆人身龙首。祠：毛用一犬祈，耳申用鱼',
		'诸犍是中国古代神话传说中的神兽。据《山海经·北山经》记载。此兽是人面豹身，牛耳一目，有长尾，能发巨声。行走时衔着尾巴，休息时盘着尾巴。','窃脂，古代神话中的鸟名。 《山海经》 中记载的一种鸟类，在一些游戏中出现的传说中可爱鸟类。 也有一些古书上说是某些鸟类的习性。 中文名 窃脂 出 处 《尔雅·释鸟》','中国古代神话中的怪兽。它有九条尾和四只耳朵，眼睛长在背上。有人说取它的皮披在身上，就不知畏惧。',
		'上古鸟名。《山海经》中记载，絜钩长得像野鸭子却长着老鼠一样的尾巴，擅长攀登树木，在哪出现哪里就容易发生瘟疫','九尾狐住在青丘国，有四只脚和九只尾巴，声音像婴儿，能吃人。','狸力，是古代中国神话传说中的神兽之一，最早记载于《山海经》。是柜山上的畏兽，狸力出现的地方，正在大兴土木。见到它的地方，地面多起伏，所以猜测狸力善于挖土','当扈是中国神话传说中的异兽。《山海经》中记载：“其状如雉，以其髯飞，食之不眴目',
		'穷奇，中国古代神话传说中的四凶之一，是西方天帝少昊的后代，因毁信恶忠，崇饰恶言，被舜流放，迁于四裔，以御魑魅；和混沌、梼杌、饕餮并称为远古“四大凶兽”。《山海经·海内北经》记载：穷奇外貌像老虎，大小如同牛般，长有一双翅膀。传说穷奇：性情凶狠，喜欢吃人。不忠不信，不听好人之言，专门听信别人的坏话。','长乘，中国古代神话中的形象。据《山海经》记载，长乘主管蠃母山，由天的九德之气所生。这个天神的外形特征是人状豹尾。',]
		return Imagelist[Statue];
	}
	var angle=0;
	var angle1=0;
	var ImageStatue=0;
	$("#left").click(function(){
		ImageStatue=ImageStatue-1;
		if(ImageStatue<0) ImageStatue=11;
		setTimeout(function(){
			$('#banner-content img').attr('src',changeImage(ImageStatue));
			document.getElementById("left-text").innerHTML = changeText(ImageStatue);
			document.getElementById("right-text").innerHTML = changeText1(ImageStatue);
		},1400)
		// console.log(changeImage(ImageStatue));
		angle=angle-720;
		angle1=angle1+720;
		audioc.play(0);
		audioc.currentTime=0;
		var rotateAngel='rotate('+angle+'deg)'
		var rotateAngel1='rotate('+angle1+'deg)'
		$('#bannerback img').css('transform',rotateAngel)
		$('#left-back img').css('transform',rotateAngel)
		$('#right-back img').css('transform',rotateAngel1)
	})
	$("#right").click(function(){
		ImageStatue=ImageStatue+1;
		if(ImageStatue>11) ImageStatue=0;
		setTimeout(function(){
			$('#banner-content img').attr('src',changeImage(ImageStatue));
			document.getElementById("left-text").innerHTML = changeText(ImageStatue);
			document.getElementById("right-text").innerHTML = changeText1(ImageStatue);
		},1400)
		audioc.play(0);
		audioc.currentTime=0;
		angle=angle+720;
		angle1=angle1-720;
		var rotateAngel='rotate('+angle+'deg)'
		var rotateAngel1='rotate('+angle1+'deg)'
		$('#bannerback img').css('transform',rotateAngel)
		$('#left-back img').css('transform',rotateAngel)
		$('#right-back img').css('transform',rotateAngel1)
	})

})