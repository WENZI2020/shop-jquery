$(function() {
	// 跳转主页
	$('h1').css('cursor', 'pointer').on('click', function() {
		window.location.assign('../home/index.html');
	});
	// 跳转登录页
	$('.s1').css('cursor', 'pointer').on('click', function() {
		window.location.assign('../login/index.html');
	});
	// 跳转注册页
	$('.s2').css('cursor', 'pointer').on('click', function() {
		window.location.assign('../register/index.html');
	});
	// 跳转秒杀页
	$('.header input+input').css('cursor', 'pointer').on('click', function() {
		window.location.assign('../seckill/index.html');
	});
	// 跳转秒杀页
	// 跳转购物车页1+样式
	// 跳转购物车页2
	$('.header h1+div+div').css('cursor', 'pointer').on('mouseover', function() {
		$('.header h1+div+div').css({
			'color': '#ffaa00',
			'border': '1px solid #ffaa00'
		});
	}).on('click', function() {
		window.location.assign('../shopcart1/index.html');
	});
	// 设置主页样式
	$('.content1 .div1>li').css('cursor', 'pointer').on('mouseover', function(e) {
		$(e.target).addClass('target').siblings('li').removeClass('target');
	});
	$('.hgroup li').css('cursor', 'pointer').on('mouseover', function(e) {
		$(e.target).css({
			'color': '#ffffff',
			'background': '#b1191a'
		}).siblings('li').css({
			'color': '#333333',
			'background': '#ffffff'
		});
	});
});
