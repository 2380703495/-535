var yulus = [
    {
        id: 1,
        yulu:'不是你的每一个想法都会得到赞同，当别人不赞同你的想法的时候，也不要急着去解释什么，因为行动其实才是最好的证明。'
    },
    {
        id: 2,
        yulu:'成功不是终点，失败也不是终结，最重要的是继续前行的勇气。'
    },
    {
        id: 3,
        yulu:'不要让追求之舟停泊在幻想的港湾，而应扬起奋斗的风帆，驶向现实生活的大海。'
    },
    {
        id: 4,
        yulu:'懂得感恩，是收获幸福的源泉。懂得感恩，你会发现原来自己周围的一切都是那样的美好。'
    },
    {
        id: 5,
        yulu:'人生就有许多这样的奇迹，看似比登天还难的事，有时轻而易举就可以做到，其中的差别就在于非凡的信念。'
    }
]

$(function () {
    var star1 = $('.star1');
    var star2 = $('.star2');
    var star3 = $('.star3');
    var star4 = $('.star4');
    var star5 = $('.star5');
    var stars = [star1,star2,star3,star4,star5]

    var time1 = setInterval(function () { move(star1) }, 1000);
    var time2 = setInterval(function () { move(star2) }, 1000);
    var time3 = setInterval(function () { move(star3) }, 1000);
    var time4 = setInterval(function () { move(star4) }, 1000);
    var time5 = setInterval(function () { move(star5) }, 1000);
    var times = [time1,time2,time3,time4,time5]
    
    stars.forEach((star, index) => {
        star.on("mouseover", function () { 
            clearInterval(times[index]);
            times[index] = null;
        })

        star.on("mouseout", function () {
            if (times[index]) {
                clearInterval(times[index]);
                times[index] = null;
            }
            setTimeout(function () {
                if (times[index]) {
                    clearInterval(times[index]);
                }
                times[index] = setInterval(function () { move(star) }, 1000);
            }, 1000);
        })
    })

    function move(star) {
        const random = Math.floor(Math.random() * 50);
        star.css({
            'transition': 'top 1s ease-in-out',
            'top': random + "vh"
        });
    }

    var i = 1
    var yulu = $('.yulu')
    var time6 = setInterval(() => {
        if (i == 5) {
            i = 0;
        }
        yulu.text(yulus[i].yulu)
        i++
    },4000)
})