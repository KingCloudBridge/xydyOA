package service;

import java.io.File;
import java.io.FileInputStream;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.List;
import java.util.Map;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

import org.apache.commons.logging.Log;
import org.apache.commons.logging.LogFactory;
import org.apache.poi.ss.usermodel.Cell;
import org.apache.poi.ss.usermodel.DateUtil;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Workbook;
import org.apache.poi.ss.usermodel.WorkbookFactory;
import org.apache.poi.ss.util.NumberToTextConverter;

import util.PageBean;
import dao.FinancialDao;
import dao.ZdDao;
import financial.AttendanceDetail;
import financial.AttendanceRecord;
import financial.BookHotel;
import financial.FYRemitClaim;

public class FinancialServiceImp2017 implements FinancialService
{
	private static final Log	log	= LogFactory.getLog(FinancialServiceImp2017.class);
	private FinancialDao		financialDao;
	private ZdDao				zdDao;
	
	public void setZdDao(ZdDao zdDao)
	{
		this.zdDao = zdDao;
	}
	
	public void setFinancialDao(FinancialDao financialDao)
	{
		this.financialDao = financialDao;
	}
	
	private String getCellValue(Cell cell)
	{
		
		String ret = "";
		if (cell != null)
		{
			switch (cell.getCellType())
			{
				case Cell.CELL_TYPE_BLANK:
					ret = "";
					break;
				case Cell.CELL_TYPE_BOOLEAN:
					ret = String.valueOf(cell.getBooleanCellValue());
					break;
				case Cell.CELL_TYPE_ERROR:
					ret = "";
					break;
				case Cell.CELL_TYPE_FORMULA:
					cell.setCellType(Cell.CELL_TYPE_STRING);
					ret = String.valueOf(cell.getStringCellValue());
					// Workbook wb = cell.getSheet().getWorkbook();
					// CreationHelper crateHelper = wb.getCreationHelper();
					// FormulaEvaluator evaluator =
					// crateHelper.createFormulaEvaluator();
					// ret = getCellValue(evaluator.evaluateInCell(cell));
					break;
				case Cell.CELL_TYPE_NUMERIC:
					if (DateUtil.isCellDateFormatted(cell))
					{
						Date theDate = cell.getDateCellValue();
						SimpleDateFormat formatter;
						formatter = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
						ret = formatter.format(theDate);
					} else
					{
						ret = NumberToTextConverter.toText(cell.getNumericCellValue());
					}
					break;
				case Cell.CELL_TYPE_STRING:
					ret = cell.getRichStringCellValue().getString();
					break;
				default:
					ret = "";
			}
		}
		if (null != ret && !"".equals(ret) && !"0".equals(ret))
		{
			return ret;
		}
		return "";
	}
	
	public boolean isNumeric(String str)
	{
		Pattern pattern = Pattern.compile("[0-9]*");
		Matcher isNum = pattern.matcher(str);
		if ("".equals(str) || !isNum.matches())
		{
			return false;
		}
		return true;
	}
	
	private boolean isExistData(Sheet sheet)
	{
		boolean flag = false;
		int rowCount = sheet.getPhysicalNumberOfRows();
		for (int r = 0; r < rowCount; r++)
		{
			Row row = sheet.getRow(r);
			if (null == row)
			{
				continue;
			}
			if (isNumeric(getCellValue(row.getCell(0))))
			{
				if (!"".equals(getCellValue(row.getCell(2))) || !"".equals(getCellValue(row.getCell(3))) || !"".equals(getCellValue(row.getCell(4)))
						|| !"".equals(getCellValue(row.getCell(5))) || !"".equals(getCellValue(row.getCell(6))) || !"".equals(getCellValue(row.getCell(7)))
						|| !"".equals(getCellValue(row.getCell(8))) || !"".equals(getCellValue(row.getCell(9))) || !"".equals(getCellValue(row.getCell(10)))
						|| !"".equals(getCellValue(row.getCell(11))) || !"".equals(getCellValue(row.getCell(12))) || !"".equals(getCellValue(row.getCell(13)))
						|| !"".equals(getCellValue(row.getCell(14))) || !"".equals(getCellValue(row.getCell(15))) || !"".equals(getCellValue(row.getCell(16)))
						|| !"".equals(getCellValue(row.getCell(17))))
				{
					flag = true;
					break;
				}
			}
		}
		return flag;
	}
	
	private boolean isExistRowData(Row row)
	{
		boolean flag = false;
		if (isNumeric(getCellValue(row.getCell(0))))
		{
			if (!"".equals(getCellValue(row.getCell(2))) || !"".equals(getCellValue(row.getCell(3))) || !"".equals(getCellValue(row.getCell(4)))
					|| !"".equals(getCellValue(row.getCell(5))) || !"".equals(getCellValue(row.getCell(6))) || !"".equals(getCellValue(row.getCell(7)))
					|| !"".equals(getCellValue(row.getCell(8))) || !"".equals(getCellValue(row.getCell(9))) || !"".equals(getCellValue(row.getCell(10)))
					|| !"".equals(getCellValue(row.getCell(11))) || !"".equals(getCellValue(row.getCell(12))) || !"".equals(getCellValue(row.getCell(13)))
					|| !"".equals(getCellValue(row.getCell(14))) || !"".equals(getCellValue(row.getCell(15))) || !"".equals(getCellValue(row.getCell(16)))
					|| !"".equals(getCellValue(row.getCell(17))))
			{
				flag = true;
			}
		}
		return flag;
	}
	
	public void saveExcel(File excel) throws Exception
	{
		financialDao.delAllRecord();
		financialDao.delAllDetail();
		// 同时支持Excel 2003、2007
		FileInputStream is = new FileInputStream(excel);
		// 这种方式 Excel 2003/2007/2010都是可以处理的
		Workbook workbook = WorkbookFactory.create(is);
		Sheet sheet = null;
		int number = workbook.getNumberOfSheets();
		for (int i = 0; i < number - 1; i++)
		{
			sheet = workbook.getSheetAt(i);
			
			if (!"补助".equals(sheet.getSheetName()))
			{
				if (!"汇总".equals(sheet.getSheetName()))
				{
					doAttDetail(sheet);
				} else
				{
					doAttend(sheet);
				}
			}
		}
	}
	
	private void doAttend(Sheet sheet)
	{
		log.info("开始记录汇总………………………………………………start……………………………………………………………………………………");
		int rowCount = sheet.getPhysicalNumberOfRows();
		// 遍历每一行
		for (int r = 2; r < rowCount; r++)
		{
			Row row = sheet.getRow(r);
			if (null == row)
			{
				continue;
			}
			if (row != null && !"".equals(getCellValue(row.getCell(3))) && !"待定".equals(getCellValue(row.getCell(3))))
			{
				AttendanceRecord attRecord = new AttendanceRecord();
				// 姓名3
				String empCode = zdDao.getEmployeeByName(getCellValue(row.getCell(3)));
				if (null != empCode && !"".equals(empCode))
				{
					
					attRecord.setEmp_code(empCode);
					// 迟到汇总q
					if (!"".equals(getCellValue(row.getCell(16))))
						attRecord.setLate(Double.valueOf(getCellValue(row.getCell(16))));
					// 其他假汇总ad
					if (!"".equals(getCellValue(row.getCell(29))))
						attRecord.setOther(Double.valueOf(getCellValue(row.getCell(29))));
					// 事假汇总aq
					if (!"".equals(getCellValue(row.getCell(42))))
						attRecord.setCasual(Double.valueOf(getCellValue(row.getCell(42))));
					// 非节假日加班汇总bq
					if (!"".equals(getCellValue(row.getCell(68))))
						attRecord.setNon_holiday(Double.valueOf(getCellValue(row.getCell(68))));
					// 今年(2017)年假br
					if (!"".equals(getCellValue(row.getCell(69))))
						attRecord.setYear_now(Double.valueOf(getCellValue(row.getCell(69))));
					// 去年(2016)结余出差bv
					if (!"".equals(getCellValue(row.getCell(74))))
						attRecord.setYear_trip_last(Double.valueOf(getCellValue(row.getCell(74))));
					// 今年(2017)出差天数bw
					if (!"".equals(getCellValue(row.getCell(75))))
						attRecord.setTrip_day_now(Double.valueOf(getCellValue(row.getCell(75))));
					// 出差可获休假by
					if (!"".equals(getCellValue(row.getCell(77))))
						attRecord.setDay_by_trip(Double.valueOf(getCellValue(row.getCell(77))));
					// 今年(2017)剩余假ca
					if (!"".equals(getCellValue(row.getCell(79))))
						attRecord.setRest_day_now(Double.valueOf(getCellValue(row.getCell(79))));
					// 元旦cb
					if (!"".equals(getCellValue(row.getCell(80))))
						attRecord.setNew_year(Double.valueOf(getCellValue(row.getCell(80))));
					// 春节cc
					if (!"".equals(getCellValue(row.getCell(81))))
						attRecord.setSpring(Double.valueOf(getCellValue(row.getCell(81))));
					// 清明cd
					if (!"".equals(getCellValue(row.getCell(82))))
						attRecord.setTomb(Double.valueOf(getCellValue(row.getCell(82))));
					// 劳动ce
					if (!"".equals(getCellValue(row.getCell(83))))
						attRecord.setLabor(Double.valueOf(getCellValue(row.getCell(83))));
					// 端午cf
					if (!"".equals(getCellValue(row.getCell(84))))
						attRecord.setDragon(Double.valueOf(getCellValue(row.getCell(84))));
					// 中秋cg
					if (!"".equals(getCellValue(row.getCell(85))))
						attRecord.setAutumn(Double.valueOf(getCellValue(row.getCell(85))));
					// 国庆ch
					if (!"".equals(getCellValue(row.getCell(86))))
						attRecord.setNational_day(Double.valueOf(getCellValue(row.getCell(86))));
					// 年终调整ci
					if (!"".equals(getCellValue(row.getCell(87))))
						attRecord.setEnd_year(Double.valueOf(getCellValue(row.getCell(87))));
					// 一月份补助cw
					if (!"".equals(getCellValue(row.getCell(101))))
						attRecord.setJan(Double.valueOf(getCellValue(row.getCell(101))));
					// 二月份补助cx
					if (!"".equals(getCellValue(row.getCell(102))))
						attRecord.setFeb(Double.valueOf(getCellValue(row.getCell(102))));
					// 三月份补助cy
					if (!"".equals(getCellValue(row.getCell(103))))
						attRecord.setMar(Double.valueOf(getCellValue(row.getCell(103))));
					// 四月份补助cz
					if (!"".equals(getCellValue(row.getCell(104))))
						attRecord.setApr(Double.valueOf(getCellValue(row.getCell(104))));
					// 五月份补助da
					if (!"".equals(getCellValue(row.getCell(105))))
						attRecord.setMay(Double.valueOf(getCellValue(row.getCell(105))));
					// 六月份补助db
					if (!"".equals(getCellValue(row.getCell(106))))
						attRecord.setJun(Double.valueOf(getCellValue(row.getCell(106))));
					// 七月份补助dc
					if (!"".equals(getCellValue(row.getCell(107))))
						attRecord.setJul(Double.valueOf(getCellValue(row.getCell(107))));
					// 八月份补助dd
					if (!"".equals(getCellValue(row.getCell(108))))
						attRecord.setAug(Double.valueOf(getCellValue(row.getCell(108))));
					// 九月份补助de
					if (!"".equals(getCellValue(row.getCell(109))))
						attRecord.setSep(Double.valueOf(getCellValue(row.getCell(109))));
					// 十月份补助df
					if (!"".equals(getCellValue(row.getCell(110))))
						attRecord.setOct(Double.valueOf(getCellValue(row.getCell(110))));
					// 十一月份补助dg
					if (!"".equals(getCellValue(row.getCell(111))))
						attRecord.setNov(Double.valueOf(getCellValue(row.getCell(111))));
					// 十二月份补助dh
					if (!"".equals(getCellValue(row.getCell(112))))
						attRecord.setDec(Double.valueOf(getCellValue(row.getCell(112))));
					log.info("姓名:" + getCellValue(row.getCell(3)) + "迟到汇总:" + getCellValue(row.getCell(16)) + "其他假汇总:" + getCellValue(row.getCell(29)) + "事假汇总:"
							+ getCellValue(row.getCell(42)) + "非节假日加班汇总:" + getCellValue(row.getCell(68)) + "今年(2017)年假:" + getCellValue(row.getCell(69)) + "去年(2016)结余出差:"
							+ getCellValue(row.getCell(74)) + "今年(2017)出差天数:" + getCellValue(row.getCell(75)) + "出差可获休假:" + getCellValue(row.getCell(77)) + "今年(2017)剩余假:"
							+ getCellValue(row.getCell(79)) + "元旦:" + getCellValue(row.getCell(80)) + "春节:" + getCellValue(row.getCell(81)) + "清明:" + getCellValue(row.getCell(82))
							+ "劳动:" + getCellValue(row.getCell(83)) + "端午:" + getCellValue(row.getCell(84)) + "中秋:" + getCellValue(row.getCell(85)) + "国庆:"
							+ getCellValue(row.getCell(86)) + "年终调整:" + getCellValue(row.getCell(87)) + "一月份补助:" + getCellValue(row.getCell(101)) + "二月份补助:"
							+ getCellValue(row.getCell(102)) + "三月份补助:" + getCellValue(row.getCell(103)) + "四月份补助:" + getCellValue(row.getCell(104)) + "五月份补助:"
							+ getCellValue(row.getCell(105)) + "六月份补助:" + getCellValue(row.getCell(106)) + "七月份补助:" + getCellValue(row.getCell(107)) + "八月份补助:"
							+ getCellValue(row.getCell(108)) + "九月份补助:" + getCellValue(row.getCell(109)) + "十月份补助:" + getCellValue(row.getCell(110)) + "十一月份补助:"
							+ getCellValue(row.getCell(111)) + "十二月份补助:" + getCellValue(row.getCell(112)));
					
					financialDao.saveAttendance(attRecord);
				}
			}
		}
		log.info("记录汇总结束………………………………………………end……………………………………………………………………………………");
	}
	
	private void doAttDetail(Sheet sheet)
	{
		if (isExistData(sheet))
		{
			int rowCount = sheet.getPhysicalNumberOfRows();
			
			for (int r = 0; r < rowCount; r++)
			{
				
				Row row = sheet.getRow(r);
				if (null == row)
				{
					continue;
				}
				if (row.getCell(0) != null && isNumeric(getCellValue(row.getCell(0))))
				{
					if (isExistRowData(row))
					{
						AttendanceDetail detail = new AttendanceDetail();
						String empCode = zdDao.getEmployeeByName(getCellValue(sheet.getRow(0).getCell(0)));
						detail.setEmp_code(empCode);
						// 迟到日期
						if (!"".equals(getCellValue(row.getCell(2))))
							detail.setLate_date(getCellValue(row.getCell(2)));
						// 迟到分钟数
						if (!"".equals(getCellValue(row.getCell(3))))
							detail.setLate_cnt(Double.valueOf(getCellValue(row.getCell(3))));
						// 迟到备注
						if (!"".equals(getCellValue(row.getCell(4))))
							detail.setLate_memo(getCellValue(row.getCell(4)));
						// 加班日期
						if (!"".equals(getCellValue(row.getCell(5))))
							detail.setOver_work_date(getCellValue(row.getCell(5)));
						// 加班天数
						if (!"".equals(getCellValue(row.getCell(6))))
							detail.setOver_work_cnt(Double.valueOf(getCellValue(row.getCell(6))));
						// 加班备注
						if (!"".equals(getCellValue(row.getCell(7))))
							detail.setOver_work_memo(getCellValue(row.getCell(7)));
						// 夜班日期
						if (!"".equals(getCellValue(row.getCell(8))))
							detail.setNight_date(getCellValue(row.getCell(8)));
						// 夜班天数
						if (!"".equals(getCellValue(row.getCell(9))))
							detail.setNight_cnt(Double.valueOf(getCellValue(row.getCell(9))));
						// 夜班备注
						if (!"".equals(getCellValue(row.getCell(10))))
							detail.setNight_memo(getCellValue(row.getCell(10)));
						// 其他假日期
						if (!"".equals(getCellValue(row.getCell(11))))
							detail.setOther_date(getCellValue(row.getCell(11)));
						// 其他假天数
						if (!"".equals(getCellValue(row.getCell(12))))
							detail.setOther_cnt(Double.valueOf(getCellValue(row.getCell(12))));
						// 其他假备注
						if (!"".equals(getCellValue(row.getCell(13))))
							detail.setOther_memo(getCellValue(row.getCell(13)));
						// 事假日期
						if (!"".equals(getCellValue(row.getCell(14))))
							detail.setCasual_date(getCellValue(row.getCell(14)));
						// 事假天数
						if (!"".equals(getCellValue(row.getCell(15))))
							detail.setCasual_cnt(Double.valueOf(getCellValue(row.getCell(15))));
						// 事假备注
						if (!"".equals(getCellValue(row.getCell(16))))
							detail.setCasual_memo(getCellValue(row.getCell(16)));
						// 记录备注
						if (!"".equals(getCellValue(row.getCell(17))))
							detail.setMemo(getCellValue(row.getCell(17)));
						log.info("姓名:" + getCellValue(sheet.getRow(0).getCell(0)) + "迟到日期:" + getCellValue(row.getCell(2)) + "迟到分钟数:" + getCellValue(row.getCell(3)) + "迟到备注:"
								+ getCellValue(row.getCell(3)) + "加班日期:" + getCellValue(row.getCell(5)) + "加班天数:" + getCellValue(row.getCell(6)) + "加班备注:"
								+ getCellValue(row.getCell(7)) + "夜班日期:" + getCellValue(row.getCell(8)) + "夜班天数:" + getCellValue(row.getCell(9)) + "夜班备注:"
								+ getCellValue(row.getCell(10)) + "其他假日期:" + getCellValue(row.getCell(11)) + "其他假天数:" + getCellValue(row.getCell(12)) + "其他假备注:"
								+ getCellValue(row.getCell(13)) + "事假日期:" + getCellValue(row.getCell(14)) + "事假天数:" + getCellValue(row.getCell(15)) + "事假备注:"
								+ getCellValue(row.getCell(16)) + "记录备注:" + getCellValue(row.getCell(17)));
						// 插入一条明细
						financialDao.insertAttendanceDetail(detail);
						
					}
				}
				
			}
			
		}
	}
	
	@SuppressWarnings("unchecked")
	public PageBean getAttendanceRecord(int pageSize, int pageNo)
	{
		return financialDao.getAttendanceRecord(pageSize, pageNo);
	}
	
	public boolean saveAttendanceDetail(String empCode)
	{
		return financialDao.saveAttendanceDetail(empCode);
	}
	
	public void updateAttendanceDetail(AttendanceDetail detail)
	{
		financialDao.updateAttendanceDetail(detail);
	}
	
	public boolean delAttendanceDetail(int id)
	{
		return financialDao.delAttendanceDetail(id);
	}
	
	@SuppressWarnings("unchecked")
	public PageBean getAttendanceDetail(int pageSize, int pageNo, String empCode)
	{
		return financialDao.getAttendanceDetail(pageSize, pageNo, empCode);
	}
	
	// 查询代理商
	public List<Object[]> rptMSByClientRpt(final Map<String, String> map)
	{
		return this.financialDao.rptMSByClientRpt(map);
	}
	
	// 酒店预定
	@SuppressWarnings("unchecked")
	@Override
	public PageBean getBookHotelList(int pageSize, int pageNo, Map<String, String> map)
	{
		return this.financialDao.getBookHotelList(pageSize, pageNo, map);
	}
	
	public boolean updateBookHotelCheck(BookHotel bh)
	{
		return financialDao.updateBookHotelCheck(bh);
	}
	
	public boolean cancelBookHotelCheck(BookHotel bh)
	{
		return financialDao.cancelBookHotelCheck(bh);
	}
	
	public String getWeiChatNo(String code)
	{
		return financialDao.getWeiChatNo(code);
	}





	@Override
	public String saveRemitExcel(File excel) throws Exception
	{
		// TODO Auto-generated method stub
		return "";
		
	}

	@Override
	public PageBean getRemitClaimRecord(int pageSize, int pageNo, int remitId)
	{
		// TODO Auto-generated method stub
		return null;
	}

	@Override
	public void saveClaim(FYRemitClaim claim)
	{
		// TODO Auto-generated method stub
		
	}

	@Override
	public void cancleClaim(int claimId)
	{
		// TODO Auto-generated method stub
		
	}

	@Override
	public PageBean getRemitAcctRecord(int pageSize, int pageNo, Map<String, String> map)
	{
		// TODO Auto-generated method stub
		return null;
	}

	@Override
	public boolean deleteRemitAcct(int remitId)
	{
		// TODO Auto-generated method stub
		return false;
	}

	@Override
	public List<Object[]> getExcelTicketInfo(Map<String, String> map)
	{
		// TODO Auto-generated method stub
		return null;
	}

	@Override
	public PageBean getTicketInfo(int pageSize, int pageNo, Map<String, String> map)
	{
		// TODO Auto-generated method stub
		return null;
	}

	@Override
	public void saveRemitAndSale(Map<String, String> map)
	{
		// TODO Auto-generated method stub
		
	}


}
