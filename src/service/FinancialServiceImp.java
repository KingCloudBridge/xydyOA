package service;

import java.io.File;
import java.io.FileInputStream;
import java.math.BigDecimal;
import java.sql.Timestamp;
import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

import material.SaleOrder;

import org.apache.commons.logging.Log;
import org.apache.commons.logging.LogFactory;
import org.apache.poi.ss.usermodel.Cell;
import org.apache.poi.ss.usermodel.DateUtil;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Workbook;
import org.apache.poi.ss.usermodel.WorkbookFactory;
import org.apache.poi.ss.util.NumberToTextConverter;

import project.MessageRecord;
import util.PageBean;
import dao.CommonDao;
import dao.FinancialDao;
import dao.MaterialDao;
import dao.MessageDao;
import dao.ZdDao;
import financial.AttendanceDetail;
import financial.AttendanceRecord;
import financial.BookHotel;
import financial.FYRemitAcct;
import financial.FYRemitClaim;

public class FinancialServiceImp implements FinancialService
{
	private static final Log	log	= LogFactory.getLog(FinancialServiceImp.class);
	private FinancialDao		financialDao;
	private ZdDao				zdDao;
	private CommonDao commonDao;
	private MaterialDao materialDao;
	
	private MessageDao messageDao;

	public void setMessageDao(MessageDao messageDao)
	{
		this.messageDao = messageDao;
	}

	public void setCommonDao(CommonDao commonDao)
	{
		this.commonDao = commonDao;
	}
	public void setZdDao(ZdDao zdDao)
	{
		this.zdDao = zdDao;
	}
	
	public void setFinancialDao(FinancialDao financialDao)
	{
		this.financialDao = financialDao;
	}
	
	public void setMaterialDao(MaterialDao materialDao)
	{
		this.materialDao = materialDao;
	}

	// 获得机票信息
	public List<Object[]> getExcelTicketInfo(Map<String, String> map){
		return financialDao.getExcelTicketInfo(map);
	}
	// 获得机票信息列表(分页)
	@SuppressWarnings("unchecked")
	public PageBean getTicketInfo( int pageSize,  int pageNo,  Map<String, String> map)
	{
		return financialDao.getTicketInfo(pageSize, pageNo, map);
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
		log.info("………………………………………………start……………………………………………………………………………………");
		MessageRecord m = new MessageRecord();
		m.setMessage_id(commonDao.getNewId("max_message_id"));
		m.setMessage_type("L");
		m.setMessage_content("有新的考勤信息，请查看微信：考勤管理->考勤管理->年假查询！");
		m.setSend_emp("00000");
		m.setWechat_no("@all");
		m.setReceive_emp("@all");
		m.setOccur_time(new Timestamp(new Date().getTime()));
		m.setStatus("2");
		messageDao.saveMessageRecord(m);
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
					// 今年(2021)年假br
					if (!"".equals(getCellValue(row.getCell(69))))
						attRecord.setYear_now(Double.valueOf(getCellValue(row.getCell(69))));
					// 2020)剩余
					if (!"".equals(getCellValue(row.getCell(70))))
						attRecord.setYear_last(Double.valueOf(getCellValue(row.getCell(70))));
					// 2020结余出差bv
					if (!"".equals(getCellValue(row.getCell(74))))
						attRecord.setYear_trip_last(Double.valueOf(getCellValue(row.getCell(74))));
					// 2021出差天数bw
					if (!"".equals(getCellValue(row.getCell(75))))
						attRecord.setTrip_day_now(Double.valueOf(getCellValue(row.getCell(75))));
					// 出差可获休假by
					if (!"".equals(getCellValue(row.getCell(77))))
						attRecord.setDay_by_trip(Double.valueOf(getCellValue(row.getCell(77))));
					// 2021剩余假ca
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
							+ getCellValue(row.getCell(42)) + "非节假日加班汇总:" + getCellValue(row.getCell(68)) + "2021年假:" + getCellValue(row.getCell(69)) + "2020剩余假:" + getCellValue(row.getCell(70))+ "2020结余出差:"
							+ getCellValue(row.getCell(74)) + "2021出差天数:" + getCellValue(row.getCell(75)) + "出差可获休假:" + getCellValue(row.getCell(77)) + "2021剩余假:"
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
						/*
						// 夜班日期
						if (!"".equals(getCellValue(row.getCell(8))))
							detail.setNight_date(getCellValue(row.getCell(8)));
						// 夜班天数
						if (!"".equals(getCellValue(row.getCell(9))))
							detail.setNight_cnt(Double.valueOf(getCellValue(row.getCell(9))));
						// 夜班备注
						if (!"".equals(getCellValue(row.getCell(10))))
							detail.setNight_memo(getCellValue(row.getCell(10)));*/
						// 其他假日期
						if (!"".equals(getCellValue(row.getCell(8))))
							detail.setOther_date(getCellValue(row.getCell(8)));
						// 其他假天数
						if (!"".equals(getCellValue(row.getCell(9))))
							detail.setOther_cnt(Double.valueOf(getCellValue(row.getCell(9))));
						// 其他假备注
						if (!"".equals(getCellValue(row.getCell(10))))
							detail.setOther_memo(getCellValue(row.getCell(10)));
						// 事假日期
						if (!"".equals(getCellValue(row.getCell(11))))
							detail.setCasual_date(getCellValue(row.getCell(11)));
						// 事假天数
						if (!"".equals(getCellValue(row.getCell(12))))
							detail.setCasual_cnt(Double.valueOf(getCellValue(row.getCell(12))));
						// 事假备注
						if (!"".equals(getCellValue(row.getCell(13))))
							detail.setCasual_memo(getCellValue(row.getCell(13)));
						// 记录备注
						if (!"".equals(getCellValue(row.getCell(14))))
							detail.setMemo(getCellValue(row.getCell(14)));
						log.info("姓名:" + getCellValue(sheet.getRow(0).getCell(0)) + "迟到日期:" + getCellValue(row.getCell(2)) + "迟到分钟数:" + getCellValue(row.getCell(3)) + "迟到备注:"
								+ getCellValue(row.getCell(3)) + "加班日期:" + getCellValue(row.getCell(5)) + "加班天数:" + getCellValue(row.getCell(6)) + "加班备注:"
								+ getCellValue(row.getCell(7))  + "其他假日期:" + getCellValue(row.getCell(8)) + "其他假天数:" + getCellValue(row.getCell(9)) + "其他假备注:"
								+ getCellValue(row.getCell(10)) + "事假日期:" + getCellValue(row.getCell(11)) + "事假天数:" + getCellValue(row.getCell(12)) + "事假备注:"
								+ getCellValue(row.getCell(13)) + "记录备注:" + getCellValue(row.getCell(14)));
						// 插入一条明细
						financialDao.insertAttendanceDetail(detail);
						
					}
				}
				
			}
			
		}
	}
	public String saveRemitExcel(File excel) throws Exception
	{
		// 同时支持Excel 2003、2007
		FileInputStream is = new FileInputStream(excel);
		// 这种方式 Excel 2003/2007/2010都是可以处理的
		Workbook workbook = WorkbookFactory.create(is);
		Sheet sheet = null;
		sheet = workbook.getSheetAt(0);
		return doRemit(sheet);
	}
	
	private String doRemit(Sheet sheet)
	{
		log.info("开始记录汇总………………………………………………doRemit start……………………………………………………………………………………");
		String result="0";
		int rowCount = sheet.getPhysicalNumberOfRows();
		String memo = "";
		Set<FYRemitAcct> set = new HashSet<FYRemitAcct>();
		// 遍历每一行
		for (int r = 2; r < rowCount; r++)
		{
			Row row = sheet.getRow(r);
			if (null == row)
			{
				continue;
			}
			if (row != null)
			{
				FYRemitAcct remitAcct = new FYRemitAcct();
				//mr.setMessage_id(commonDao.getNewId("max_message_id"));
				remitAcct.setRemit_id(commonDao.getNewId("max_remit_id"));
				String  remitAcctStr = getCellValue(row.getCell(0));
				remitAcct.setRemit_acct(remitAcctStr);
				String payTime=getCellValue(row.getCell(1));
				SimpleDateFormat format=new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
				try
				{
					remitAcct.setPay_time(format.parse(payTime));
				} catch (ParseException e)
				{
					e.printStackTrace();
				}
				remitAcct.setRemit_company(getCellValue(row.getCell(3)));
				remitAcct.setMy_acct(getCellValue(row.getCell(6)));
//				Double inAmount =Double.valueOf(getCellValue(row.getCell(7)).replace(",", ""));
				String inAmount = getCellValue(row.getCell(7)).replace(",", "");
				BigDecimal inAmountBigDecimal=new BigDecimal(inAmount);
				remitAcct.setIn_amount(inAmountBigDecimal);
				remitAcct.setBalance(inAmountBigDecimal);
				if (!"".equals(getCellValue(row.getCell(8))))
				{
//					Double outAmount =Double.valueOf(getCellValue(row.getCell(8)).replace(",", ""));
					String outAmount = getCellValue(row.getCell(8)).replace(",", "");
					remitAcct.setOut_amount(new BigDecimal(outAmount));
				}
				remitAcct.setStatus("0");
				String remark = getCellValue(row.getCell(5));
				remitAcct.setRemark(remark);
				
				if (!set.add(remitAcct))
				{
					log.info("含有重复记录！");
					result = "-1";
					return result;
				}
				log.info("对方账号:" + getCellValue(row.getCell(0)) + "交易时间:" + getCellValue(row.getCell(1))
						+ "对方公司:" + getCellValue(row.getCell(3)) + "我的账户:"+ getCellValue(row.getCell(6))
						+ "入账金额:" + getCellValue(row.getCell(7)) + "出账金额:"+ getCellValue(row.getCell(8))
						+ "摘要:" + getCellValue(row.getCell(5)));
				
				FYRemitAcct remitAcctByPayTime = financialDao.getRemitAcctByPayTime(payTime,remitAcctStr,inAmountBigDecimal,remark);
				if (remitAcctByPayTime==null)
				{
					memo+=getCellValue(row.getCell(3))+"\r\n"+"金额:"+getCellValue(row.getCell(7))+"|摘要:"+getCellValue(row.getCell(5))+"\r\n";
					financialDao.saveOrUpateRemitAcct(remitAcct);
				}
			}
		}
		result = "1";
		if (!set.isEmpty())
		{
			MessageRecord m = new MessageRecord();
			m.setMessage_id(commonDao.getNewId("max_message_id"));
			m.setMessage_type("M");
			m.setMessage_content(memo);
			m.setSend_emp("00014");
			//徐婷+张静+董董+张云+周磊+刘工+何总+房子
			m.setWechat_no("13683678318|mushroom4149|13581770179|13911852004|zhou197811|liu.shuchun|13901039373|18511835076");
			m.setReceive_emp("13683678318|mushroom4149|13581770179|13911852004|zhou197811|liu.shuchun|13901039373|18511835076");
			m.setOccur_time(new Timestamp(new Date().getTime()));
			m.setStatus("2");
			messageDao.saveMessageRecord(m);
		}
		log.info("记录汇总结束………………………………………………doRemit end……………………………………………………………………………………");
		return result;
	}
	public boolean deleteRemitAcct(int remitId)
	{
		return financialDao.deleteRemitAcct(remitId);
	}
	//回款认领
	public void saveClaim(FYRemitClaim claim)
	{
		FYRemitAcct remitAcct = financialDao.getRemitAcct(claim.getRemit_id());
		
		if (remitAcct==null)
		{
			throw new RuntimeException("查询数据库对象为空");
		}
		//如果认领余额和剩余金额相等 那么就认为认领结束
		if (remitAcct.getBalance().compareTo(claim.getClaim_amount())==0)
		{
			remitAcct.setStatus("1");
		}
		remitAcct.setBalance(remitAcct.getBalance().subtract(claim.getClaim_amount()));
		financialDao.saveOrUpateRemitAcct(remitAcct);
		claim.setClaim_id(commonDao.getNewId("max_claim_id"));
		claim.setClaim_status("0");//已经认领
		financialDao.saveClaim(claim);
	}
	public void cancleClaim(int claimId)
	{
		FYRemitClaim claim = financialDao.getRemitClaim(claimId);
		if (claim==null)
		{
			throw new RuntimeException("查询认领对象为空");
		}
		FYRemitAcct remitAcct = financialDao.getRemitAcct(claim.getRemit_id());
		if (remitAcct==null)
		{
			throw new RuntimeException("查询回款对象为空");
		}
		BigDecimal claimAmount = claim.getClaim_amount();
		financialDao.deleteRemitClaim(claim);
		
		remitAcct.setBalance(remitAcct.getBalance().add(claimAmount));
		remitAcct.setStatus("0");
		financialDao.saveOrUpateRemitAcct(remitAcct);
	}
	@SuppressWarnings("unchecked")
	public PageBean getAttendanceRecord(int pageSize, int pageNo)
	{
		return financialDao.getAttendanceRecord(pageSize, pageNo);
	}
	@SuppressWarnings("unchecked")
	public PageBean getRemitAcctRecord(int pageSize, int pageNo,Map<String, String> map)
	{
		return financialDao.getRemitAcctRecord(pageSize, pageNo,map);
	}
	@SuppressWarnings("unchecked")
	public PageBean getRemitClaimRecord(int pageSize, int pageNo,int remitId)
	{
		return financialDao.getRemitClaimRecord(pageSize, pageNo, remitId);
	}
	public void saveRemitAndSale(Map<String, String> map)
	{
		String remitMoney = map.get("remitMoney");
		Integer remitId = Integer.parseInt(map.get("remitId"));
		Integer sorderId = Integer.parseInt(map.get("sorderId"));
		String remitMemo = map.get("remitMemo");
		String empCode = map.get("empCode");
		String empName = map.get("empName");
		BigDecimal money = new BigDecimal(remitMoney);//录入金额 将要回款金额
		
		FYRemitAcct remitAcct = financialDao.getRemitAcct(remitId);
		remitAcct.setSorder_id(sorderId);
		BigDecimal remainMoney=remitAcct.getBalance().subtract(money);
		if (remainMoney.compareTo(new BigDecimal("0"))==0)
		{
			remitAcct.setStatus("1");//已认领
		}else{
			remitAcct.setStatus("2");//部分认领
		}
		remitAcct.setBalance(remainMoney);//回款记录剩余金额
		financialDao.saveOrUpateRemitAcct(remitAcct);
		
		
		SaleOrder saleOrder = materialDao.getSaleOrder(sorderId);
		String agency = saleOrder.getAgency_name();
		saleOrder.setRemit_id(remitId);
		saleOrder.setRemit_money(saleOrder.getRemit_money().add(money));//已回款金额累加
		saleOrder.setUn_remit_money(saleOrder.getUn_remit_money().subtract(money));//未回款金额
		saleOrder.setRemit_memo(remitMemo);
		materialDao.saveSaleOrder(saleOrder);
		
		FYRemitClaim claim = new FYRemitClaim();
		claim.setClaim_id(commonDao.getNewId("max_claim_id"));
		claim.setRemit_id(remitId);
		claim.setClaim_amount(money);//认领金额=已回款金额
		claim.setAgency(agency);
		claim.setClaim_code(empCode);
		claim.setClaim_emp(empName);
		claim.setClaim_status("0");//已经认领
		claim.setClaim_time(new Timestamp(new Date().getTime()));
		financialDao.saveClaim(claim);
		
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
}
