@echo off
setlocal enabledelayedexpansion

:: 检查是否安装了必要的工具（系统自带的mspaint）
where mspaint >nul 2>&1
if %errorlevel% neq 0 (
    echo 发现画图工具，准备转换...
) else (
    echo 错误：未找到必要的图片处理工具，请检查系统是否完整
    pause
    exit /b 1
)

:: 获取当前文件夹路径（脚本所在文件夹）
set "folder=%~dp0"
echo 处理文件夹：%folder%

:: 询问是否保留原PNG文件
set /p "keep=转换后是否保留原PNG文件？(y/n): "

:: 遍历所有PNG文件
set count=0
for %%f in (*.png) do (
    set /a count+=1
    set "filename=%%~nf"
    set "jpgfile=!filename!.jpg"
    
    :: 检查目标文件是否已存在
    if exist "!jpgfile!" (
        echo 跳过：!jpgfile! 已存在
        goto nextfile
    )
    
    :: 使用画图工具进行格式转换
    echo 正在转换：%%f -> !jpgfile!
    mspaint /pt "%%f" "!jpgfile!" >nul 2>&1
    
    :: 检查转换是否成功
    if exist "!jpgfile!" (
        echo 转换成功：!jpgfile!
        :: 如果不保留原文件则删除
        if /i not "!keep!"=="y" (
            del /f /q "%%f"
            echo 已删除原文件：%%f
        )
    ) else (
        echo 转换失败：%%f
    )
    
    :nextfile
)

echo.
if %count% equ 0 (
    echo 未发现PNG文件
) else (
    echo 处理完成，共处理 %count% 个PNG文件
)

endlocal
pause