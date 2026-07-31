package action;

import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.InputStream;
import java.io.UnsupportedEncodingException;
import java.sql.Timestamp;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import net.sf.json.JSONObject;
import service.FinancialService;
import util.ExcelUtil;
import util.JacksonUtil;
import util.MessageUtil;
import util.PageBean;
import com.opensymphony.xwork2.ActionSupport;
import financial.AttendanceDetail;

import financial.*;


public class FinancialAction extends ActionSupport
{
	private static final long	serialVersionUID	= 1L;
	private String				jsonString;
	private int					limit;
	private int					start;
	private File				excel;
	private FinancialService	financialService;

	
	private String ticketId;
	
	
	private String code;
	
	public String getTicketId()
	{
		return ticketId;
	}

	public void setTicketId(String ticketId)
	{
		this.ticketId = ticketId;
	}

	public String getCode()
	{
		return code;
	}

	public void setCode(String code)
	{
		this.code = code;
	}

	public String getJsonString()
	{
		return jsonString;
	}
	
	public void setJsonString(String jsonString)
	{
		this.jsonString = jsonString;
	}
	
	public int getLimit()
	{
		return limit;
	}
	
	public void setLimit(int limit)
	{
		this.limit = limit;
	}
	
	public int getStart()
	{
		return start;
	}
	
	public void setStart(int start)
	{
		this.start = start;
	}
	
	public File getExcel()
	{
		return excel;
	}
	
	public void setExcel(File excel)
	{
		this.excel = excel;
	}
	
	public void setFinancialService(FinancialService financialService)
	{
		this.financialService = financialService;
	}
	
	@SuppressWarnings("unchecked")
	public InputStream getExportExcelTicket() throws UnsupportedEncodingException
	{			
		String title = "订票记录：";
		Map<String, String> map = new HashMap<String, String>();
		if(null != jsonString && !"".equals(jsonString))
		{
			// 将前台传过来的字符串参数放进map里面
			JSONObject jasonObject = JSONObject.fromObject(jsonString);
			map = (Map) jasonObject;
			
			title = "（" + map.get("startDate") + "  --  " + map.get("endDate") + "）";
		}
		
		List<Object[]> data_list = financialService.getExcelTicketInfo(map);
		
		String[] header = new String[] {"订票人","期望日期", "申请时间", "出发地", "目的地","航班","价格", "一级审核人","二级审核人","手机","原因","备注", "本人签字"};
		int[] type = new int[] {ExcelUtil.STRING, ExcelUtil.STRING,ExcelUtil.STRING, ExcelUtil.STRING,ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING,ExcelUtil.STRING,ExcelUtil.STRING,ExcelUtil.STRING,ExcelUtil.STRING};
		
		ExcelUtil eu = new ExcelUtil();
		eu.fillSheetWithDataList(ticketId, 0, 0, title, header, type, data_list);
		String file = eu.exportToExcelFile(ticketId);
		InputStream is = null;
		byte[] b = null;
		try
		{
			is = new FileInputStream(file);
			b = new byte[is.available()];
			is.read(b);
			is.close();
			this.setCode(new String(file.substring(file.lastIndexOf("\\")).getBytes("GBK"), "ISO-8859-1"));
		} catch (Exception e)
		{
			e.printStackTrace();
		}
		
		return new ByteArrayInputStream(b);
	}
	// 获取机票信息
	@SuppressWarnings("unchecked")
	public String getTicketList()
	{
		Map<String, String> map = new HashMap<String, String>();
		if (null != jsonString && !"".equals(jsonString))
		{
			// 将前台传过来的字符串参数放进map里面
			JSONObject jasonObject = JSONObject.fromObject(jsonString);
			map = (Map) jasonObject;
		}
		PageBean bean = financialService.getTicketInfo(limit, start, map);
		String json = JacksonUtil.getJsonFromEntity(bean, null);
		this.setJsonString(json);
		return SUCCESS;
	}
	// 查询考勤数据
	@SuppressWarnings("unchecked")
	public String getAttendance()
	{
		PageBean bean = financialService.getAttendanceRecord(limit, start);
		String json = JacksonUtil.getJsonFromEntity(bean, "yyyy-MM-dd HH:mm:ss");
		this.setJsonString(json);
		return SUCCESS;
	}
	
	// 查询销售回款列表
	@SuppressWarnings("unchecked")
	public String getRemitAcct()
	{
		
		Map<String, String> map = new HashMap<String, String>();
		if (null != jsonString && !"".equals(jsonString))
		{
			// 将前台传过来的字符串参数放进map里面
			JSONObject jasonObject = JSONObject.fromObject(jsonString);
			map = (Map) jasonObject;
		}
		PageBean bean = financialService.getRemitAcctRecord(limit, start,map);
		String json = JacksonUtil.getJsonFromEntity(bean, "yyyy-MM-dd HH:mm:ss");
		this.setJsonString(json);
		return SUCCESS;
	}
	@SuppressWarnings("unchecked")
	public String saveRemitAndSale()
	{
		try
		{
			Map<String, String> map = new HashMap<String, String>();
			if (null != jsonString && !"".equals(jsonString))
			{
				JSONObject jasonObject = JSONObject.fromObject(jsonString);
				map = (Map) jasonObject;
			}
			
			financialService.saveRemitAndSale(map);
			setJsonString("{success:true}");
		} catch (Exception e)
		{
			setJsonString("{failure:true}");
			e.printStackTrace();
		}
		return SUCCESS;
	}
	private  int remitId;
	private  int sorderId;
	
	public int getRemitId()
	{
		return remitId;
	}

	public void setRemitId(int remitId)
	{
		this.remitId = remitId;
	}

	public int getSorderId()
	{
		return sorderId;
	}

	public void setSorderId(int sorderId)
	{
		this.sorderId = sorderId;
	}

	// 查询销售回款认领列表
	@SuppressWarnings("unchecked")
	public String getRemitClaim()
	{
		PageBean bean = financialService.getRemitClaimRecord(limit, start, remitId);
		String json = JacksonUtil.getJsonFromEntity(bean, "yyyy-MM-dd HH:mm:ss");
		this.setJsonString(json);
		return SUCCESS;
	}
	public String importData()
	{
		try
		{
			financialService.saveExcel(excel);
			setJsonString("{success:true}");
		} catch (Exception e)
		{
			setJsonString("{failure:true}");
			e.printStackTrace();
		}
		return SUCCESS;
	}
	public String importRemitData()
	{
		try
		{
			String result = financialService.saveRemitExcel(excel);
			setJsonString("{success:true,status:"+result+"}");
		} catch (Exception e)
		{
			setJsonString("{failure:true}");
			e.printStackTrace();
		}
		return SUCCESS;
	}
	
	public String deleteRemitAcct()
	{
		try
		{
			financialService.deleteRemitAcct(remitId);
			setJsonString("{success:true}");
		} catch (Exception e)
		{
			setJsonString("{failure:true}");
			e.printStackTrace();
		}
		return SUCCESS;
	}
	
	private String	empCode;
	private String empName;
	public String getEmpCode()
	{
		return empCode;
	}
	
	public void setEmpCode(String empCode)
	{
		this.empCode = empCode;
	}
	
	public String getEmpName()
	{
		return empName;
	}

	public void setEmpName(String empName)
	{
		this.empName = empName;
	}

	public String saveDetail()
	{
		if (financialService.saveAttendanceDetail(empCode))
		{
			setJsonString("{success:true}");
		} else
		{
			setJsonString("{failure:true}");
		}
		return SUCCESS;
	}
	public String saveClaim()
	{
		try
		{
			FYRemitClaim claim= (FYRemitClaim) JacksonUtil.getEntityFromJson(jsonString, FYRemitClaim.class,  "yyyy-MM-dd hh:mm:ss");
			claim.setClaim_time(new Timestamp(new Date().getTime()));
			financialService.saveClaim(claim);
			setJsonString("{success:true}");
		} catch (Exception e)
		{
			setJsonString("{failure:true}");
			e.printStackTrace();
		}
		return SUCCESS;
	}
	private int claimId;
	
	public int getClaimId()
	{
		return claimId;
	}

	public void setClaimId(int claimId)
	{
		this.claimId = claimId;
	}

	public String cancleClaim()
	{
		try
		{
			financialService.cancleClaim(claimId);
			setJsonString("{success:true}");
		} catch (Exception e)
		{
			setJsonString("{failure:true}");
			e.printStackTrace();
		}
		return SUCCESS;
	}
	public String updateDetail()
	{
		try
		{
			AttendanceDetail detail= (AttendanceDetail) JacksonUtil.getEntityFromJson(jsonString, AttendanceDetail.class,  "yyyy-MM-dd hh:mm:ss");
			financialService.updateAttendanceDetail(detail);
			setJsonString("{success:true}");
		} catch (Exception e)
		{
			setJsonString("{failure:true}");
			e.printStackTrace();
		}
		return SUCCESS;
	}
	private int id;
	
	public int getId()
	{
		return id;
	}

	public void setId(int id)
	{
		this.id = id;
	}

	public String delDetail()
	{
		try
		{
			financialService.delAttendanceDetail(id);
			setJsonString("{success:true}");
		} catch (Exception e)
		{
			setJsonString("{failure:true}");
			e.printStackTrace();
		}
		return SUCCESS;
	}
	
	@SuppressWarnings("unchecked")
	public String getDetail()
	{
		PageBean bean = financialService.getAttendanceDetail(limit, start,empCode);
		String json = JacksonUtil.getJsonFromEntity(bean, null);
		this.setJsonString(json);
		return SUCCESS;
	}
	
	// 耗材查询
	@SuppressWarnings("unchecked")
	public String rptMSByClientRpt()
	{
		Map<String, String> map = new HashMap<String, String>();
		if (null != jsonString && !"".equals(jsonString))
		{
			// 将前台传过来的字符串参数放进map里面
			JSONObject jasonObject = JSONObject.fromObject(jsonString);
			map = (Map) jasonObject;
		}
		List<Object[]> list = financialService.rptMSByClientRpt(map);
		String json = JacksonUtil.getJsonFromEntity(list, null);
		this.setJsonString(json);
		return SUCCESS;
	}
	
	// 耗材查询
	@SuppressWarnings("unchecked")
	public String rptHKByEmail() {
		// System.out.println(jsonString);
		Map<String, String> map = new HashMap<String, String>();
		if (null != jsonString && !"".equals(jsonString)) {
			// 将前台传过来的字符串参数放进map里面
			JSONObject jasonObject = JSONObject.fromObject(jsonString);
			map = (Map) jasonObject;
		}
		List<Object[]> list = financialService.rptMSByClientRpt(map);
		String json = JacksonUtil.getJsonFromEntity(list, null);
		this.setJsonString(json);
		return SUCCESS;
	}

	// 酒店预定模块
	/**
	 * 酒店预定
	 * 
	 * @return
	 */
	private BookHotel bh;

	@SuppressWarnings("unchecked")
	public String getBookHotelList() {
		Map<String, String> map = new HashMap<String, String>();
		if (null != jsonString && !"".equals(jsonString)) {
			// 将前台传过来的字符串参数放进map里面
			JSONObject jasonObject = JSONObject.fromObject(jsonString);
			map = (Map) jasonObject;
		}
		PageBean bean = financialService.getBookHotelList(limit, start, map);
		String json = JacksonUtil.getJsonFromEntity(bean, null);
		this.setJsonString(json);
		return SUCCESS;
	}


	public String saveBookHotelCheck() {
		JSONObject json = JSONObject.fromObject(jsonString);
		jsonString = JacksonUtil.getJsonFromEntity(json, "yyyy-MM-dd hh:mm:ss");
		bh = (BookHotel) JacksonUtil.getEntityFromJson(jsonString,
				BookHotel.class, "yyyy-MM-dd hh:mm:ss");
		bh.setOrder_flag("1");
		String weiChat = financialService.getWeiChatNo(bh.getEmp_code());
		try {
			//微信通知田姐
//			TextMessage tm = new TextMessage();
//			tm.setTouser(weiChat);
//			tm.setToparty("");
//			tm.setTotag("");
//			tm.setMsgtype("text");
//			tm.setAgentid("1");
//			tm.setText("你"+bh.getArrival_date()+"到"+bh.getCity()+"的酒店已预定成功，请查看(\"http://www.xydy-pas.com/webChat/bookHotel.do?method=respBookHotel&id=" + bh.getId()+"\")");
//			tm.setSafe("0");
			String postJson = JacksonUtil.getJsonFromEntity(bh, "yyyy-MM-dd HH:mm:ss");
			MessageUtil.sendBookHotel(weiChat,postJson);
			financialService.updateBookHotelCheck(bh);
			setJsonString("{success:true}");
		} catch (Exception e) {
			setJsonString("{failure:true}");
		}
		return SUCCESS;
	}


	public String cancelBookHotelCheck() {
		JSONObject json = JSONObject.fromObject(jsonString);
		jsonString = JacksonUtil.getJsonFromEntity(json, "yyyy-MM-dd hh:mm:ss");
		bh = (BookHotel) JacksonUtil.getEntityFromJson(jsonString,
				BookHotel.class, "yyyy-MM-dd hh:mm:ss");
		String weiChat = financialService.getWeiChatNo(bh.getEmp_code());
		try {
			//微信通知田姐
//			TextMessage tm = new TextMessage();
//			tm.setTouser(weiChat);
//			tm.setToparty("");
//			tm.setTotag("");
//			tm.setMsgtype("text");
//			tm.setAgentid("1");
//			tm.setText(new Text("你"+bh.getArrival_date()+"到"+bh.getCity()+"的酒店预定申请已被取消"));
//			tm.setSafe("0");
			String postJson = JacksonUtil.getJsonFromEntity(bh, "yyyy-MM-dd HH:mm:ss");
			MessageUtil.cancelBookHotel(weiChat,postJson);
			financialService.cancelBookHotelCheck(bh);
			setJsonString("{success:true}");
		} catch (Exception e) {
			setJsonString("{failure:true}");
		}
		return SUCCESS;
	}
}
