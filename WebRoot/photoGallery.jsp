<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>120张图片展示</title>
    <!-- 引入Tailwind CSS -->
    <script src="https://cdn.tailwindcss.com"></script>
    <!-- 引入Font Awesome -->
    <link href="https://cdn.jsdelivr.net/npm/font-awesome@4.7.0/css/font-awesome.min.css" rel="stylesheet">
    
    <style>
        /* 图片网格布局 */
        .photo-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
            gap: 12px;
        }
        
        /* 图片项样式 */
        .photo-item {
            aspect-ratio: 1;
            overflow: hidden;
            border-radius: 6px;
            cursor: pointer;
            transition: all 0.3s ease;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
        
        .photo-item img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            transition: transform 0.5s ease;
        }
        
        .photo-item:hover {
            transform: translateY(-5px);
            box-shadow: 0 8px 16px rgba(0,0,0,0.15);
        }
        
        .photo-item:hover img {
            transform: scale(1.05);
        }
        
        /* 模态框样式 */
        .modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-color: rgba(0,0,0,0.9);
            z-index: 1000;
            display: none;
            align-items: center;
            justify-content: center;
            padding: 20px;
        }
        
        .modal.active {
            display: flex;
        }
        
        .modal-content {
            position: relative;
            max-width: 90%;
            max-height: 90%;
        }
        
        .modal img {
            max-width: 100%;
            max-height: 85vh;
            border: 4px solid white;
            border-radius: 4px;
        }
        
        /* 导航和关闭按钮 */
        .close-btn {
            position: absolute;
            top: -40px;
            right: 0;
            color: white;
            font-size: 30px;
            cursor: pointer;
            width: 40px;
            height: 40px;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        
        .close-btn:hover {
            background-color: rgba(255,255,255,0.2);
            border-radius: 50%;
        }
        
        .nav-btn {
            position: absolute;
            top: 50%;
            transform: translateY(-50%);
            color: white;
            font-size: 40px;
            background: rgba(0,0,0,0.5);
            border: none;
            width: 60px;
            height: 60px;
            border-radius: 50%;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            opacity: 0.7;
            transition: all 0.3s;
        }
        
        .nav-btn:hover {
            opacity: 1;
            background: rgba(0,0,0,0.7);
        }
        
        .prev-btn {
            left: -80px;
        }
        
        .next-btn {
            right: -80px;
        }
        
        /* 加载状态 */
        .loading {
            color: white;
            font-size: 24px;
        }
        
        /* 响应式调整 */
        @media (max-width: 768px) {
            .photo-grid {
                grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
                gap: 8px;
            }
            
            .nav-btn {
                font-size: 28px;
                width: 50px;
                height: 50px;
            }
            
            .prev-btn {
                left: 10px;
            }
            
            .next-btn {
                right: 10px;
            }
        }
    </style>
</head>
<body class="bg-gray-100 p-4 md:p-6">
    <header class="mb-8">
        <h1 class="text-2xl md:text-3xl font-bold text-gray-800">图片展示库</h1>
        <p class="text-gray-600">点击图片可查看大图</p>
    </header>
    
    <!-- 图片网格容器 -->
    <div id="photoContainer" class="photo-grid"></div>
    
    <!-- 加载更多按钮 -->
    <div class="mt-8 text-center">
        <button id="loadMoreBtn" class="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            <i class="fa fa-refresh mr-2"></i>加载更多
        </button>
    </div>
    
    <!-- 图片查看模态框 -->
    <div id="photoModal" class="modal">
        <div class="modal-content">
            <span class="close-btn">&times;</span>
            <button class="nav-btn prev-btn">&lsaquo;</button>
            <div class="loading" style="display: none;">
                <i class="fa fa-spinner fa-spin"></i> 加载中...
            </div>
            <img id="modalImage" src="" alt="图片大图">
            <button class="nav-btn next-btn">&rsaquo;</button>
        </div>
    </div>

    <script>
        // 图片配置 - 路径为 upload/image，共120张
        const totalPhotos = 120;
        const imagePath = 'upload/image'; // 图片存放路径
        const imageExtension = '.jpg'; // 图片扩展名，根据实际情况修改        
        
        // 生成图片URL数组
        const photoUrls = [];
        for (let i = 1; i <= totalPhotos; i++) {
            // 构建完整路径：upload/image/photo1.jpg, upload/image/photo2.jpg...
  			photoUrls.push('upload/image/photo'+i+'.jpg'); 
        }
        console.log(photoUrls)
        // 分页加载配置
        let loadedCount = 0;
        const batchSize = 30; // 每次加载30张
        let currentPhotoIndex = 0;
        
        // DOM元素
        const photoContainer = document.getElementById('photoContainer');
        const loadMoreBtn = document.getElementById('loadMoreBtn');
        const modal = document.getElementById('photoModal');
        const modalImage = document.getElementById('modalImage');
        const closeBtn = document.querySelector('.close-btn');
        const prevBtn = document.querySelector('.prev-btn');
        const nextBtn = document.querySelector('.next-btn');
        const loadingIndicator = document.querySelector('.loading');
        
        // 初始加载第一批图片
        loadPhotos();
        
        // 加载图片函数
        function loadPhotos() {
            const endIndex = Math.min(loadedCount + batchSize, photoUrls.length);
            
            // 显示加载状态
            loadMoreBtn.disabled = true;
            loadMoreBtn.innerHTML = '<i class="fa fa-spinner fa-spin mr-2"></i>加载中...';
            
            // 模拟加载延迟（实际项目可去掉）
            setTimeout(() => {
                for (let i = loadedCount; i < endIndex; i++) {
                    const photoDiv = document.createElement('div');
                    photoDiv.className = 'photo-item';
                    
                    const img = document.createElement('img');
                    img.src = photoUrls[i];
                    img.alt = `照片 ${i + 1}`;
                    img.loading = 'lazy'; // 懒加载
                    
                    // 点击查看大图
                    img.addEventListener('click', () => openModal(i));
                    
                    // 图片加载失败处理
                    img.addEventListener('error', () => {
                        img.src = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMDAgMjAwIj48cGF0aCBkPSJNMTgwIDMwSDIwQzkuNSAzMCAwIDM5LjUgMCA1MFYxNTBDMCAxNjAuNSA5LjUgMTcwIDIwIDE3MEgxODBDMTkwLjUgMTcwIDIwMCAxNjAuNSAyMDAgMTUwdjEwME0xMDAgMTY1Yy0xNy43IDAtMzAtMTIuMy0zMC0zMFM4Mi4zIDEwNSAxMDAgMTA1czMwIDEyLjMgMzAgMzAtMTIuMyAzMC0zMCAzMFMxMTcuNyAxNjUgMTAwIDE2NU0xMDAgNzVjMTcuNyAwIDMwIDEyLjMgMzAgMzBzLTEyLjMgMzAtMzAgMzAtMzAtMTIuMy0zMC0zMGEzMCAzMCAwIDEgMCAwLTYwczEyLjMtMzAgMzAtMzB6Ii8+PC9zdmc+'
                        img.alt = `照片 ${i + 1} 加载失败`;
                    });
                    
                    photoDiv.appendChild(img);
                    photoContainer.appendChild(photoDiv);
                }
                
                loadedCount = endIndex;
                
                // 更新按钮状态
                if (loadedCount >= photoUrls.length) {
                    loadMoreBtn.disabled = true;
                    loadMoreBtn.innerHTML = '<i class="fa fa-check mr-2"></i>已加载全部';
                } else {
                    loadMoreBtn.disabled = false;
                    loadMoreBtn.innerHTML = '<i class="fa fa-refresh mr-2"></i>加载更多';
                }
            }, 600);
        }
        
        // 打开模态框查看大图
        function openModal(index) {
            currentPhotoIndex = index;
            
            // 显示加载状态
            loadingIndicator.style.display = 'block';
            modalImage.style.display = 'none';
            
            // 预加载图片
            const tempImg = new Image();
            tempImg.src = photoUrls[index];
            
            tempImg.onload = function() {
                modalImage.src = photoUrls[index];
                modalImage.alt = `照片 ${index + 1}`;
                loadingIndicator.style.display = 'none';
                modalImage.style.display = 'block';
            };
            
            tempImg.onerror = function() {
                modalImage.src = '';
                modalImage.alt = `照片 ${index + 1} 加载失败`;
                loadingIndicator.innerHTML = '<i class="fa fa-exclamation-triangle"></i> 加载失败';
            };
            
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
        
        // 关闭模态框
        function closeModal() {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }
        
        // 上一张图片
        function prevPhoto() {
            currentPhotoIndex = (currentPhotoIndex - 1 + photoUrls.length) % photoUrls.length;
            openModal(currentPhotoIndex);
        }
        
        // 下一张图片
        function nextPhoto() {
            currentPhotoIndex = (currentPhotoIndex + 1) % photoUrls.length;
            openModal(currentPhotoIndex);
        }
        
        // 事件监听
        loadMoreBtn.addEventListener('click', loadPhotos);
        closeBtn.addEventListener('click', closeModal);
        prevBtn.addEventListener('click', (e) => { e.stopPropagation(); prevPhoto(); });
        nextBtn.addEventListener('click', (e) => { e.stopPropagation(); nextPhoto(); });
        
        // 点击模态框背景关闭
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });
        
        // 键盘导航
        document.addEventListener('keydown', (e) => {
            if (modal.classList.contains('active')) {
                if (e.key === 'Escape') closeModal();
                if (e.key === 'ArrowLeft') prevPhoto();
                if (e.key === 'ArrowRight') nextPhoto();
            }
        });
    </script>
</body>
</html>
    