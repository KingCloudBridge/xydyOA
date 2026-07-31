package util;

import java.io.FileOutputStream;
import java.io.UnsupportedEncodingException;
import java.util.ArrayList;
import java.util.List;

import javax.servlet.ServletContext;

import org.apache.poi.hssf.usermodel.HSSFCell;
import org.apache.poi.hssf.usermodel.HSSFCellStyle;
import org.apache.poi.hssf.usermodel.HSSFRow;
import org.apache.poi.hssf.usermodel.HSSFSheet;
import org.apache.poi.hssf.usermodel.HSSFWorkbook;
import org.apache.struts2.ServletActionContext;

public class ExcelUtil
{
	public static int BLANK = HSSFCell.CELL_TYPE_BLANK;
	public static int BOOLEAN = HSSFCell.CELL_TYPE_BOOLEAN;
	public static int ERROR = HSSFCell.CELL_TYPE_ERROR;
	public static int FORMULA = HSSFCell.CELL_TYPE_FORMULA;
	public static int NUMERIC = HSSFCell.CELL_TYPE_NUMERIC;
	public static int STRING = HSSFCell.CELL_TYPE_STRING;
	
	HSSFWorkbook workbook;
	HSSFSheet sheet;
	HSSFRow row;
	HSSFCell cell;
	
	public ExcelUtil()
	{
		// 创建工作表对象
		workbook = new HSSFWorkbook();
	}
	
	public void fillSheetWithDataList(String sheet_name, int start_row_index, int start_column_index, String title, String[] header, int[] type, List<Object[]> data_list) throws UnsupportedEncodingException
	{
		//中文处理
		String file_name  =  java.net.URLDecoder.decode(sheet_name,"UTF-8");
		// 判断后创建sheet
		sheet = workbook.getSheet(file_name);
		if(sheet == null)
			sheet = workbook.createSheet(file_name);
		
		HSSFCellStyle cell_style = workbook.createCellStyle();
		cell_style.setBorderBottom(HSSFCellStyle.BORDER_THIN); //下边框
		cell_style.setBorderLeft(HSSFCellStyle.BORDER_THIN);//左边框
		cell_style.setBorderTop(HSSFCellStyle.BORDER_THIN);//上边框
		cell_style.setBorderRight(HSSFCellStyle.BORDER_THIN);//右边框
		
		try
		{
			// 数据列表列数量
			int column_count = header.length;
			// 数据列表行数量
			int row_count = data_list.size();
			
			// 写入标题
			row = sheet.getRow(start_row_index);
			if(row ==null)
				row = sheet.createRow(start_row_index);
			cell = row.createCell(start_column_index);
			cell.setCellType(STRING);
			cell.setCellValue(title);
			cell.setCellStyle(cell_style);
			
			// 写入列名行
			row = sheet.getRow(start_row_index + 1);
			if(row ==null)
				row = sheet.createRow(start_row_index + 1);
			for(int i = 0; i < column_count; i++)
			{
				cell = row.createCell(start_column_index + i);
				cell.setCellType(STRING);
				cell.setCellValue(header[i]);
				cell.setCellStyle(cell_style);
			}
			// 写入数据，并设置数据格式
			for(int i = 0; i < row_count; i++)
			{
			row = sheet.getRow(start_row_index + i + 2);
				if(row ==null)
					row = sheet.createRow(start_row_index + i + 2);
				for(int j = 0; j < column_count; j++)
				{
					cell = row.createCell(start_column_index + j);
					cell.setCellType(type[j]);
					Object o = data_list.get(i)[j];
					cell.setCellValue(o == null ? "" : o.toString());
					cell.setCellStyle(cell_style);
					
					// 设置自动列宽
					sheet.autoSizeColumn(start_column_index + j);
				}
			}
		}
		catch(Exception e)
		{
			e.printStackTrace();
		}
	}
	
	public String exportToExcelFile(String file_name)
	{

		// 获取保存文件路径
		ServletContext context = ServletActionContext.getServletContext();
		String dir = "upload\\tempAttachments";
		String path = context.getRealPath(dir) + "\\";
		String pathname = path + file_name + ".xls";
//		String pathname = "E:\\temp\\testxls.xls";
		
		try
		{
			FileOutputStream fos=new FileOutputStream(pathname);
			workbook.write(fos);
			fos.flush();
			fos.close();
		}
		catch(Exception e)
		{
			e.printStackTrace();
		}
		
		return pathname;
	}
	
	
	

	public static void main(String[] args) throws UnsupportedEncodingException
	{
		// 测试类，示例类，传入参数为：模块id，表头列表，数据格式列表，数据内容列表
		String sheet_name = "0822";
		
		String[] header = new String[] {"编号", "姓名"};

		int[] type = new int[] {ExcelUtil.NUMERIC, ExcelUtil.STRING};
		
		List<Object[]> data_list = new ArrayList<Object[]>();
		Object[] o1 = new Object[]{"1", "一一一一一一一一一一一一一一一一一一"};
		Object[] o2 = new Object[]{"2", "二"};
		Object[] o3 = new Object[]{"3", "三"};
		data_list.add(o1);
		data_list.add(o2);
		data_list.add(o3);
		
		ExcelUtil eu = new ExcelUtil();
		eu.fillSheetWithDataList(sheet_name, 0, 0, "test1", header, type, data_list);
		eu.fillSheetWithDataList(sheet_name, 10, 5, "test2", header, type, data_list);
		eu.fillSheetWithDataList(sheet_name + "(2)", 10, 0, "test3", header, type, data_list);
		String file = eu.exportToExcelFile("");
		System.out.println(file);
	}

}