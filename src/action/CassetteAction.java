package action;

import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.InputStream;
import java.io.UnsupportedEncodingException;
import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.apache.commons.lang.ArrayUtils;
import org.apache.log4j.Logger;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.xssf.usermodel.XSSFRow;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;

import net.sf.json.JSONArray;
import net.sf.json.JSONObject;
import service.CassetteService;
import util.ExcelUtil;
import util.JacksonUtil;
import util.MailSenderInfo;
import util.MessageUtil;
import util.PageBean;
import util.SimpleMailSender;
import cassette.CassetteOrderDetail;
import cassette.CassetteOrderInfo;
import cassette.HospCassetteMachine;
import cassette.YhCassetteAssembleDetail;
import cassette.YhCassetteAssembleInfo;
import cassette.YhCassetteInvoice;
import cassette.YhCassetteShipDetail;
import cassette.YhCassetteShipInfo;
import cassette.YhCassetteVoucherDetail;
import cassette.YhCassetteVoucherInfo;
import cassette.YhPartVoucherDetail;
import cassette.YhPartVoucherInfo;

import com.opensymphony.xwork2.ActionSupport;
import dao.CommonDao;
import dao.ZdDao;
import dictinfo.XtEmployee;
import financial.FYRemitClaim;

public class CassetteAction extends ActionSupport
{ 
	private static final long serialVersionUID = 1L;
	private static final Logger	log					= Logger.getLogger(CassetteAction.class);
	private CassetteService cassetteService;
	private CommonDao commonDao;
	private String jsonString;
	private int limit;
	private int start;
	private String code;
	private String id;
	private Map<String, String> conditions;
	
	public CassetteService getCassetteService()
	{
		return cassetteService;
	}
	public void setCassetteService(CassetteService cassetteService)
	{
		this.cassetteService = cassetteService;
	}
	public CommonDao getCommonDao()
	{
		return commonDao;
	}
	public void setCommonDao(CommonDao commonDao)
	{
		this.commonDao = commonDao;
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
	public String getCode()
	{
		return code;
	}
	public void setCode(String code)
	{
		this.code = code;
	}
	public String getId()
	{
		return id;
	}
	public void setId(String id)
	{
		this.id = id;
	}
	public Map<String, String> getConditions()
	{
		return conditions;
	}
	public void setConditions(Map<String, String> conditions)
	{
		this.conditions = conditions;
	}

	/**
	 * Tab
	 * 1.订单处理
	 * 2.药盒装配
	 */
	/**
	 * 获取订单信息详情
	 * @return 
	 */
		@SuppressWarnings("unchecked")
		public String getCasOrderInfoList(){
			Map<String, String> map = new HashMap<String, String>();
			if (null != jsonString && !"".equals(jsonString)) {
				// 将前台传过来的字符串参数放进map里面
				JSONObject jasonObject = JSONObject.fromObject(jsonString);
				map = (Map) jasonObject;
			}
			PageBean bean=cassetteService.getCasOrderInfoList(limit, start,map);
			String json = JacksonUtil.getJsonFromEntity(bean, null);
			this.setJsonString(json);
			return SUCCESS;
		}
		
		/**
		 * 保存药盒订单
		 */
		private CassetteOrderInfo CassetteOrderInfo;
		public String saveCassetteOrderInfo() {
			CassetteOrderInfo = (CassetteOrderInfo) JacksonUtil.getEntityFromJson(jsonString, CassetteOrderInfo.class,  "yyyy-MM-dd hh:mm:ss");
			try
			{
				CassetteOrderInfo.setConfirm_flag("0");
				CassetteOrderInfo.setForm_date(new Date());
				CassetteOrderInfo.setOrder_no("DD"+commonDao.getNewDateId("max_cas_order_no", "yyMMdd", 2));
				CassetteOrderInfo.setReq_id(commonDao.getNewId("max_cas_req_id"));
				if(CassetteOrderInfo.getCas_code().equals("Z")){
					CassetteOrderInfo.setOrder_status("2");
				}else{
					CassetteOrderInfo.setOrder_status("0");
				}
				//判断
				cassetteService.saveCassetteOrderInfo(CassetteOrderInfo);
				setJsonString("{success:true}");
			} catch (Exception e)
			{
				e.printStackTrace();
				setJsonString("{failure:true}");
			}
			return SUCCESS;
		}
		/**
		 * 生成需要药样的订单
		 * @return
		 */
		public String createOrder(){

			CassetteOrderInfo = (CassetteOrderInfo) JacksonUtil.getEntityFromJson(jsonString, CassetteOrderInfo.class,  "yyyy-MM-dd hh:mm:ss");
			Integer req_id=CassetteOrderInfo.getReq_id();
			List<Integer> list=cassetteService.getCassetteOrderDetailItemId(req_id);
			CassetteOrderDetail cod = null;
			try
			{
//				CassetteOrderInfo.setOrder_status("4");
				cassetteService.updateCassetteOrderInfo(CassetteOrderInfo);
				CassetteOrderInfo.setConfirm_flag("0");
				CassetteOrderInfo.setForm_date(new Date());
//				CassetteOrderInfo.setOrder_no("DD"+commonDao.getNewDateId("max_cas_order_no", "yyMMdd", 2));
				CassetteOrderInfo.setReq_id(commonDao.getNewId("max_cas_req_id"));
				CassetteOrderInfo.setOrder_no(CassetteOrderInfo.getOrder_no()+"01");
				if(CassetteOrderInfo.getCas_code().equals("Z")){
					CassetteOrderInfo.setOrder_status("2");
				}else{
					CassetteOrderInfo.setOrder_status("0");
				}
				CassetteOrderInfo.setRemark(CassetteOrderInfo.getOrder_no()+"药样订单");
//				CassetteOrderInfo.setOrder_status(orderStatus)
				cassetteService.saveCassetteOrderInfo(CassetteOrderInfo);
				for(int i = 0;i<list.size();i++){
					cod = new CassetteOrderDetail();
					cod = cassetteService.getCasOrderDetailById(req_id, list.get(i));
					cod.setReq_id(CassetteOrderInfo.getReq_id());
					cassetteService.saveCassetteOrderDetail(cod);
					
				}
				
				setJsonString("{success:true}");
			} catch (Exception e)
			{
				e.printStackTrace();
				setJsonString("{failure:true}");
			}
			return SUCCESS;
		
		}
		/**
		 * 更新订单信息
		 * @return
		 */
		public String updateCassetteOrderInfo(){

			CassetteOrderInfo = (CassetteOrderInfo) JacksonUtil.getEntityFromJson(jsonString, CassetteOrderInfo.class,  "yyyy-MM-dd hh:mm:ss");
			try
			{
				cassetteService.updateCassetteOrderInfo(CassetteOrderInfo);
				setJsonString("{success:true}");
			} catch (Exception e)
			{
				setJsonString("{failure:true}");
			}
			return SUCCESS;			
		}
		/**
		 * 删除药盒订单
		 * @return
		 */
		public String delCassetteOrderInfo(){
			
			CassetteOrderInfo = (CassetteOrderInfo) JacksonUtil.getEntityFromJson(jsonString, CassetteOrderInfo.class,  "yyyy-MM-dd hh:mm:ss");
//			System.out.println("++++++++"+CassetteOrderInfo.getOrder_no());
			try
			{
				cassetteService.delCassetteOrderInfo(CassetteOrderInfo);
				setJsonString("{success:true}");
			} catch (Exception e)
			{
				setJsonString("{failure:true}");
			}
			return SUCCESS;
		}
	
		/**
		 * 获取药盒订单明细
		 * @return
		 */
		@SuppressWarnings("unchecked")
		public String getCassetteOrderDetail(){
//			System.out.println("id:"+id);
			PageBean bean=cassetteService.getCassetteOrderDetail(limit, start, id);
			String json = JacksonUtil.getJsonFromEntity(bean, null);
			this.setJsonString(json);
			return SUCCESS;
		}
		/**
		 * 导入订单
		 */
		private File excel;
		private CassetteOrderDetail casorderdetail;

		
		public String saveExcel(){
			if(this.excel != null){
				try{
				JSONObject json = JSONObject.fromObject(jsonString);
				String payFlag = json.getString("whether_pay");
				Double price = Double.parseDouble(json.getString("cas_price"));
//				String payFlag = jsonString;
				InputStream in = new FileInputStream(excel);
				XSSFWorkbook workbook=new XSSFWorkbook(in);
				workbook.getNumberOfSheets();
				Sheet oFirstSheet = workbook.getSheetAt(0);
				int rows = (oFirstSheet.getLastRowNum())+1;
				CassetteOrderDetail cod = null;
				XSSFRow hrw=null;
				int newId = Integer.parseInt(id);
				
				for (int i = 1; i < rows; i++) {
					hrw = (XSSFRow) oFirstSheet.getRow(i);
					int qty=Integer.parseInt(hrw.getCell(2).toString().trim().substring(0,hrw.getCell(2).toString().trim().indexOf(".")));
					for(int a=0;a<qty;a++){				
					cod = new CassetteOrderDetail();
					cod.setReq_id(newId);
					cod.setItem_id(commonDao.getMaxSubId("item_id", "dbo.yh_cassette_order_detail","req_id",newId+""));
					cod.setReq_drug_name(hrw.getCell(3).toString().trim());
					cod.setReq_manuf_name(hrw.getCell(6).toString().trim());
					cod.setCase_qty(1);
					cod.setCas_price(price);
					cod.setReq_drug_spec(hrw.getCell(5).toString().trim());
					cod.setCas_code(code);
					cassetteService.saveExcel(cod);
					}
				}
				setJsonString("{success:true,reqId:"+newId+"}");
				in.close();
			} catch (Exception e) {
				setJsonString("{failure:true}");
				e.printStackTrace();
			}
		}
		return SUCCESS;
		}

		private String jsonData;
		private String jsonData1;
		private CassetteOrderDetail cod;
		/**
		 * 匹配药品
		 */
		public String updateCassetteOrderDetail(){
			try{
			cod = (CassetteOrderDetail) JacksonUtil.getEntityFromJson(jsonData1, CassetteOrderDetail.class,  "yyyy-MM-dd hh:mm:ss");
			JSONObject json = JSONObject.fromObject(jsonData);
//			JSONObject json1 = JSONObject.fromObject(jsonData1);
			if(json.getString("slidingholder") != null && !"null".equals(json.getString("slidingholder"))){
			int slidingholder = Integer.parseInt(json.getString("slidingholder"));
			cod.setSlidingholder(slidingholder);
			}else{
				cod.setSlidingholder(null);
			}
			if(json.getString("tip") != null && !"null".equals(json.getString("tip"))){
			int tip = Integer.parseInt(json.getString("tip"));
			cod.setTip(tip);
			}else{
				cod.setTip(null);
			}
			if(null != json.getString("ppheight")  && !"null".equals(json.getString("ppheight"))){
			cod.setPpheight(Double.parseDouble(json.getString("ppheight")));
			}else{
				cod.setPpheight(null);
			}
			if(null != json.getString("rpm") && !"null".equals(json.getString("rpm"))){
				cod.setRpm(json.getString("rpm"));
			}else{
				cod.setRpm("");
			}
			if("不能制作".equals(json.getString("vane").replaceAll(" ", ""))){
				cod.setCas_result("4");
				cod.setShip_status("0");
			}else{
			if(code.equals("Z")){
				cod.setShip_status("1");
				cod.setCas_result("5");
			}else{
			cod.setShip_status("0");
			cod.setCas_result("1");
			}
			}
			if(null == cod.getFee_type() || "null".equals(cod.getFee_type())){
				cod.setFee_type("0");
			}		
			if(null != json.getString("drug_name") && !"null".equals(json.getString("drug_name"))){
				cod.setDrug_name(json.getString("drug_name"));
			}else{
				cod.setDrug_name("");
			}
			if(null != json.getString("drug_goodsname") && !"null".equals(json.getString("drug_goodsname"))){
				cod.setDrug_goodsname(json.getString("drug_goodsname"));
			}else{
				cod.setDrug_goodsname("");
			}
			if(null != json.getString("drug_spec") && !"null".equals(json.getString("drug_spec"))){
				cod.setDrug_spec(json.getString("drug_spec"));
			}else{
				cod.setDrug_spec("");
			}
			if(null != json.getString("vane") && !"null".equals(json.getString("vane"))){
				cod.setVane(json.getString("vane"));
			}else{
				cod.setVane("");
			}
			if(null != json.getString("cup") && !"null".equals(json.getString("cup"))){
				cod.setCup(json.getString("cup"));	
			}else{
				cod.setCup("");
			}
			if(null != json.getString("partition_plate") && !"null".equals(json.getString("partition_plate"))){
				cod.setPartition_plate(json.getString("partition_plate"));		
			}else{
				cod.setPartition_plate("");
			}	
			cod.setCas_code(code);
			cod.setCase_qty(1);
			if(null != json.getString("drug_code") && !"null".equals(json.getString("drug_code"))){
				cod.setDrug_code(json.getString("drug_code"));	
			}else{
				cod.setDrug_code("");
			}
			cassetteService.updateCassetteOrderDetail(cod);
			setJsonString("{success:true}");
		} catch (Exception e)
		{
			setJsonString("{failure:true}");
		}
			return SUCCESS;			
		}
	/**
	 * 修改装配单明细，同时更新订单明细
	 * @return
	 */
		public String updateAsmDetail(){

			try{
			ycad = (YhCassetteAssembleDetail) JacksonUtil.getEntityFromJson(jsonData, YhCassetteAssembleDetail.class,  "yyyy-MM-dd hh:mm:ss");
			
			//更新订单明细里面的记录
			//根据订单编号查找订单req_id
			if(null != code && !"".equals(code)){
			CassetteOrderInfo = cassetteService.getCasOrderDetailByOrderNo(code);
			int reqId=CassetteOrderInfo.getReq_id();
			int itemId=ycad.getItem_id();
			cod = cassetteService.getCasOrderDetailById(reqId, itemId);
			cod.setCup(ycad.getCup());
			cod.setVane(ycad.getVane());
			cod.setRpm(ycad.getRpm());
			cod.setPpheight(ycad.getPpheight());
			cod.setPartition_plate(ycad.getPartition_plate());
			cod.setTip(ycad.getTip());
			cod.setSlidingholder(ycad.getSlidingholder());
			cassetteService.updateCassetteOrderDetail(cod);
			}
			cassetteService.updateAsmDetail(ycad);
			
			setJsonString("{success:true}");
		} catch (Exception e)
		{
			setJsonString("{failure:true}");
		}
			return SUCCESS;			
		
			
		}
		@SuppressWarnings("unchecked")
		public String checkCassetteOrderDetail(){
			PageBean bean = cassetteService.checkCassetteOrderDetail(code,id);
			String json = JacksonUtil.getJsonFromEntity(bean, null);
			this.setJsonString(json);
			return SUCCESS;
		
		}
		//取消检查成品
		@SuppressWarnings("unchecked")
		public String cancleCassetteOrderDetail(){
			PageBean bean = cassetteService.cancleCassetteOrderDetail(code,id);
			String json = JacksonUtil.getJsonFromEntity(bean, null);
			this.setJsonString(json);
			return SUCCESS;
		
		}
	/**
	 * 从药品数据库中添加药品到订单明细
	 * @return
	 */
		public String addCassetteOrderDetail(){
			JSONObject json = JSONObject.fromObject(jsonData);
			try{
			int newId = Integer.parseInt(id);
			CassetteOrderDetail casod = new CassetteOrderDetail();
			casod.setReq_id(newId);
			casod.setItem_id(commonDao.getMaxSubId("item_id", "dbo.yh_cassette_order_detail","req_id",newId+""));
			casod.setCase_qty(1);
			if(null != json.getString("slidingholder") && !"null".equals(json.getString("slidingholder"))){
				casod.setSlidingholder(Integer.parseInt(json.getString("slidingholder")));
			}
			if(null != json.getString("rpm") && !"null".equals(json.getString("rpm"))){
				casod.setRpm(json.getString("rpm"));
			}
			if(null != json.getString("ppheight") && !"null".equals(json.getString("ppheight"))){
				casod.setPpheight(Double.parseDouble(json.getString("ppheight")));	
			}
			if(null != json.getString("drug_name") && !"null".equals(json.getString("drug_name"))){
				casod.setDrug_name(json.getString("drug_name"));			
			}
			if(null != json.getString("drug_goodsname") && !"null".equals(json.getString("drug_goodsname"))){
				casod.setDrug_goodsname(json.getString("drug_goodsname"));			
			}
			if(null != json.getString("drug_spec") && !"null".equals(json.getString("drug_spec"))){
				casod.setDrug_spec(json.getString("drug_spec"));
			}
			if(null != json.getString("vane") && !"null".equals(json.getString("vane"))){
				casod.setVane(json.getString("vane"));
			}
			casod.setFee_type("0");
			if("不能制作".equals(json.getString("vane").replaceAll(" ", ""))){
				casod.setCas_result("4");
				casod.setShip_status("0");
			}else{
			if(code.equals("Z")){
				casod.setShip_status("1");
				casod.setCas_result("5");
			}else{
			casod.setShip_status("0");
			casod.setCas_result("1");
			}
			}
			casod.setCas_code(code);
//			System.out.println(json.getString("tip")+"!!!!!!!!!!!!!!!!!!!!!!!!!!!!");
			if(null != json.getString("tip") && !"null".equals(json.getString("tip"))){
			casod.setTip((Integer)Integer.parseInt(json.getString("tip")));
			}
			if(null != json.getString("cup") && !"null".equals(json.getString("cup"))){
				casod.setCup(json.getString("cup"));
			}
			if(null != json.getString("partition_plate") && !"null".equals(json.getString("partition_plate"))){
				casod.setPartition_plate(json.getString("partition_plate"));	
			}
			if(null != json.getString("drug_code") && !"null".equals(json.getString("drug_code"))){
				casod.setDrug_code(json.getString("drug_code"));
			}
			cassetteService.addCassetteOrderDetail(casod);
//			System.out.println((json.getString("tip").getClass()+"!!!!!!!!!!!!!!!!!!!!!!!"));
			setJsonString("{success:true}");
		} catch (Exception e)
		{
			setJsonString("{failure:true}");
		}
			return SUCCESS;
		}
		/**
		 * 删除订单明细
		 * @return
		 */
		public String delCassetteOrderDetail() {
			String[] obj = jsonString.split("[ ]{1}");
//			System.out.println(obj.length);
//			System.out.println(jsonString.length()+"");
//			String[] ids = id.split("[ ]{1}");
//			JSONObject json = JSONObject.fromObject(jsonString);
//			json.remove("cassette_color");
//			jsonString = json.toString();
//			cod = (CassetteOrderDetail) JacksonUtil.getEntityFromJson(jsonString, CassetteOrderDetail.class,  "yyyy-MM-dd hh:mm:ss");
			for(int i = 0; i < obj.length; i++)
			{
				CassetteOrderDetail casOd=new CassetteOrderDetail();
				Integer itemId = Integer.parseInt(obj[i]);
				Integer reqId = Integer.parseInt(id);
				casOd = cassetteService.getCasOrderDetailById(reqId,itemId);
			
			try
			{
				cassetteService.delCassetteOrderDetail(casOd);
				setJsonString("{success:true}");
			} catch (Exception e)
			{
				setJsonString("{failure:true}");
			}
			}
			return SUCCESS;
		}
		/**
		 * 更新订单明细
		 * @return
		 */
		public String updateCassetteOrderDetailList(){

			cod = (CassetteOrderDetail) JacksonUtil.getEntityFromJson(jsonString,CassetteOrderDetail.class, "yyyy-MM-dd");
//			System.out.println(cod.getFee_type()+"@@@@@@@@@@@@@@@@@@@@");
			cassetteService.updateCassetteOrderDetail(cod);
			setJsonString("{success:true}");
			
			return SUCCESS;
		}
		/**
		 * 审核订单
		 */
		private int req_id;
		@SuppressWarnings("unchecked")
		public String confirmCassetteOrderInfo(){
			PageBean bean = cassetteService.confirmCassetteOrderInfo(req_id,emp_id);
			String json = JacksonUtil.getJsonFromEntity(bean, null);
			this.setJsonString(json);
			return SUCCESS;
		}
		/**
		 * 药盒订单装配
		 * @return
		 */
		@SuppressWarnings("unchecked")
		public String getCassetteAssembleInfo(){
			Map<String, String> map = new HashMap<String, String>();
			if (null != jsonString && !"".equals(jsonString)) {
				// 将前台传过来的字符串参数放进map里面
				JSONObject jasonObject = JSONObject.fromObject(jsonString);
				map = (Map) jasonObject;
			}
			PageBean bean=cassetteService.getCassetteAssembleInfo(limit, start,map);
			String json = JacksonUtil.getJsonFromEntity(bean, null);
			this.setJsonString(json);
			return SUCCESS;
		}
		/**
		 * 获取药盒订单装配明细
		 * @return
		 */
		@SuppressWarnings("unchecked")
		public String getCassetteAssembleDetail(){
			PageBean bean=cassetteService.getCassetteAssembleDetail(limit, start, id);
			String json = JacksonUtil.getJsonFromEntity(bean, null);
			this.setJsonString(json);
			return SUCCESS;
		}
		/**
		 * 生成药盒装配
		 * @return
		 */
		private YhCassetteAssembleInfo ycai;
		private YhCassetteAssembleDetail ycad;
		public String saveCassetteAssembleInfo(){
			CassetteOrderInfo = (CassetteOrderInfo) JacksonUtil.getEntityFromJson(jsonData, CassetteOrderInfo.class,  "yyyy-MM-dd hh:mm:ss");
			ycai=new YhCassetteAssembleInfo();
			
//			CassetteOrderDetail cod =cassetteService.getCasOrderDetailById(78,1);
			try
			{
				ycai.setAsm_id(commonDao.getNewId("max_cassette_asm_id"));
				ycai.setAsm_no("ZP"+commonDao.getNewDateId("max_cassette_asm_no", "yyMMdd", 2));
				ycai.setAsm_date(new Date());
				ycai.setConfirm_flag("0");
				ycai.setOrder_no(CassetteOrderInfo.getOrder_no());
				if(CassetteOrderInfo.getHosp_code() != null && !"".equals(CassetteOrderInfo.getHosp_code())){
					ycai.setAsm_type("0");
				}else{
					ycai.setAsm_type("1");
				}
				ycai.setHosp_code(CassetteOrderInfo.getHosp_code());
				ycai.setAsm_emp(id);
//				ycai.setCas_cde("L");
				
//				cassetteService.getCasOrderDetail(CassetteOrderInfo.getReq_id());
				if(cassetteService.getCasOrderDetail(CassetteOrderInfo.getReq_id()) !=null && !"".equals(cassetteService.getCasOrderDetail(CassetteOrderInfo.getReq_id()))){
				for(int i=0;i<cassetteService.getCasOrderDetail(CassetteOrderInfo.getReq_id()).size();i++){
					ycad = new YhCassetteAssembleDetail();
					cod = new CassetteOrderDetail();
					ycad.setCas_code("L");
					ycad.setAsm_id(ycai.getAsm_id());
					
					cod =cassetteService.getCasOrderDetailById(CassetteOrderInfo.getReq_id(),cassetteService.getCasOrderDetail(CassetteOrderInfo.getReq_id()).get(i));
//					ycad.setItem_id(commonDao.getMaxSubId("item_id", "dbo.yh_cassette_assemble_detail","asm_id",ycai.getAsm_id()+""));
					ycad.setItem_id(cod.getItem_id());
					ycad.setAsm_flag("0");
					ycad.setCas_qty(1);
					ycad.setDrug_code(cod.getDrug_code());
//					ycad.setCup(cassetteService.getDrugInfoByCode(cod.getDrug_code()).getCup());
					ycad.setCup(cod.getCup());
					ycad.setPartition_plate(cod.getPartition_plate());
					ycad.setPpheight(cod.getPpheight());
					ycad.setRpm(cod.getRpm());
					ycad.setSlidingholder(cod.getSlidingholder());
					ycad.setTip(cod.getTip());
					ycad.setVane(cod.getVane());
					cassetteService.saveCassetteAssembleDetail(ycad);
				}
				}
				cassetteService.saveCassetteAssembleInfo(ycai);
				setJsonString("{success:true}");
			} catch (Exception e)
			{
				setJsonString("{failure:true}");
			}
			
//			System.out.println(cassetteService.getCasOrderDetailById(CassetteOrderInfo.getReq_id(),cassetteService.getCasOrderDetail(CassetteOrderInfo.getReq_id()).get(0)));
//			System.out.println(cassetteService.getCasOrderDetail(CassetteOrderInfo.getReq_id())+"###########");
			return SUCCESS;
		}
		/**
		 * 生成装配单明细
		 * @return
		 */
		@SuppressWarnings("unchecked")
		public String saveAsmDetail(){
			Map<String, String> map = new HashMap<String, String>();
			ycad = new YhCassetteAssembleDetail();
			if (null != jsonData && !"".equals(jsonData)) {
				// 将前台传过来的字符串参数放进map里面
				JSONObject jasonObject = null;
				try
				{
					jasonObject = JSONObject.fromObject(jsonData);
				} catch(Exception e)
				{
					e.printStackTrace();
				}
				map = (Map) jasonObject;		
			try
			{
				ycad.setAsm_flag("0");
				ycad.setAsm_id(Integer.parseInt(id));
				ycad.setAsm_remark(map.get("asm_remark"));
				ycad.setCas_code("L");
				ycad.setCas_qty(1);
				ycad.setCup(map.get("cup"));
				ycad.setItem_id(commonDao.getMaxSubId("item_id", "dbo.yh_cassette_assemble_detail","asm_id",id+""));
				ycad.setPartition_plate(map.get("partition_plate"));
				ycad.setPpheight((Double)Double.parseDouble(map.get("ppheight")));
				ycad.setSlidingholder((Integer)Integer.parseInt(map.get("slidingholder")));
				if(map.get("tip") != null && !"".equals(map.get("tip"))){
				ycad.setTip((Integer)Integer.parseInt(map.get("tip")));
				}
				ycad.setVane(map.get("vane"));
				ycad.setRpm(map.get("rpm"));
				cassetteService.saveCassetteAssembleDetail(ycad);
				setJsonString("{success:true}");
			} catch (Exception e)
			{
				setJsonString("{failure:true}");
			}
			}
			return SUCCESS;
		}
		/**
		 * 新建样品装配单
		 * @return
		 */
		@SuppressWarnings("unchecked")
		public String saveCasAsmAction(){
			Map<String, String> map = new HashMap<String, String>();
//			Map<String, String> map1 = new HashMap<String, String>();
			SimpleDateFormat format = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
			ycai = new YhCassetteAssembleInfo();
//			ycad = new YhCassetteAssembleDetail();
			if (null != jsonData && !"".equals(jsonData)) {
				// 将前台传过来的字符串参数放进map里面
				JSONObject jasonObject = null;
//				JSONObject jasonObject1 = null;
				try
				{
					jasonObject = JSONObject.fromObject(jsonData);
//					jasonObject1 = JSONObject.fromObject(jsonData1);
				} catch(Exception e)
				{
					e.printStackTrace();
				}
				map = (Map) jasonObject;
//				map1 = (Map)jasonObject1;			
			try
			{
				ycai.setAsm_id(commonDao.getNewId("max_cassette_asm_id"));
				ycai.setAsm_no("ZP"+commonDao.getNewDateId("max_cassette_asm_no", "yyMMdd", 2));
				ycai.setAsm_date(format.parse(map.get("asm_date")));
				ycai.setConfirm_flag("0");			
				ycai.setAsm_emp(id);
				ycai.setAsm_desc(map.get("remark"));
				ycai.setAsm_type("1");
				cassetteService.saveCassetteAssembleInfo(ycai);
				setJsonString("{success:true}");
			} catch (Exception e)
			{
				setJsonString("{failure:true}");
			}
			}
			return SUCCESS;
		}
		/**
		 * 删除装配单
		 * @return
		 */
		public String delCasAsmInfo(){
			
			ycai = (YhCassetteAssembleInfo) JacksonUtil.getEntityFromJson(jsonString, YhCassetteAssembleInfo.class,  "yyyy-MM-dd hh:mm:ss");
			try
			{
				cassetteService.delCasAsmInfo(ycai);
				setJsonString("{success:true}");
			} catch (Exception e)
			{
				setJsonString("{failure:true}");
			}
			return SUCCESS;
		}
		/**
		 * 生成药盒ID
		 */
		private int[] itemids;
		public String saveCasId(){
			int asmid=Integer.parseInt(id);
			List<Integer> myList = cassetteService.getCasAsmDetailSize(asmid);
			int[] item=ArrayUtils.toPrimitive(myList.toArray(new Integer[myList.size()]));;
			int i=myList.size();
//			String yearLast = new SimpleDateFormat("yy",Locale.CHINESE).format(Calendar.getInstance().getTime());
			try{
			for(int j=0;j<i;j++){
				ycad = new YhCassetteAssembleDetail();
				ycad=cassetteService.getCasAsmByItemId(asmid,item[j]);
				ycad.setCas_id("L"+commonDao.getNewDateId("max_cas_id", "yy", 6));
				cassetteService.updateAsmDetail(ycad);
			}
			setJsonString("{success:true}");
			}catch(Exception e){
				setJsonString("{failure:true}");
			}
			return SUCCESS;
		}
		/**
		 * 导入样品装配单excel
		 * @return
		 */
		public String saveAsmExcel(){
			if(this.excel != null){
				try{
				InputStream in = new FileInputStream(excel);
				XSSFWorkbook workbook=new XSSFWorkbook(in);
				workbook.getNumberOfSheets();
				Sheet oFirstSheet = workbook.getSheetAt(0);
				int rows = oFirstSheet.getLastRowNum()+1;
				YhCassetteAssembleDetail cad = null;
				XSSFRow hrw=null;
				int newId = Integer.parseInt(id);
//				System.out.println(newId+"####ddddddddddddd############");
				for (int i = 1; i < rows; i++) {
					hrw = (XSSFRow) oFirstSheet.getRow(i);
					int qty=Integer.parseInt(hrw.getCell(1).toString().trim().substring(0,hrw.getCell(1).toString().trim().indexOf(".")));
					for(int a=0;a<qty;a++){				
					cad = new YhCassetteAssembleDetail();
					cad.setAsm_id(newId);
					cad.setItem_id(commonDao.getMaxSubId("item_id", "dbo.yh_cassette_assemble_detail","asm_id",newId+""));
					cad.setCup(hrw.getCell(2).toString().trim());
					cad.setVane(hrw.getCell(3).toString().trim());
					cad.setCas_qty(1);
					cad.setSlidingholder(Integer.parseInt(hrw.getCell(4).toString().trim().substring(0,hrw.getCell(4).toString().trim().indexOf("."))));
					cad.setTip(Integer.parseInt(hrw.getCell(5).toString().trim().substring(0,hrw.getCell(5).toString().trim().indexOf("."))));
					cad.setPartition_plate(hrw.getCell(6).toString().trim());
					
//					cad.setPpheight(Double.parseDouble(hrw.getCell(7).toString().trim()));
//					cad.setPpheight(hrw.getCell(7) == null || "".equals(hrw.getCell(7)) ? null : Double.parseDouble(hrw.getCell(7).toString().trim()));
					System.out.println(hrw.getCell(7).toString().getClass().getName()+"!!!!!!!!!!");
					if(null != hrw.getCell(7).toString() && !"".equals(hrw.getCell(7).toString())){
						cad.setPpheight(Double.parseDouble(hrw.getCell(7).toString().trim()));
					}else{
						cad.setPpheight(null);
					}
					if(null != hrw.getCell(8).toString() && !"".equals(hrw.getCell(8).toString())){
						cad.setRpm(hrw.getCell(8).toString().trim());
					}else{
						cad.setRpm("");
					}
					
					cad.setCas_code("L");
					cassetteService.saveAsmExcel(cad);
					}
				}
				setJsonString("{success:true,reqId:"+newId+"}");
				in.close();
			} catch (Exception e) {
				setJsonString("{failure:true}");
				e.printStackTrace();
			}
		}
		return SUCCESS;
		}
		/**
		 * 审核装配单
		 * @return
		 */
		@SuppressWarnings("unchecked")
		public String confirmAssemble(){
			PageBean bean = cassetteService.confirmAssemble(req_id,emp_id);
			String json = JacksonUtil.getJsonFromEntity(bean, null);
			this.setJsonString(json);
			return SUCCESS;
		}
		/**
		 * 订单取消审核
		 * @return
		 */
		@SuppressWarnings("unchecked")
		public String cancleOrder(){
			PageBean bean = cassetteService.cancleOrder(req_id,emp_id);
			String json = JacksonUtil.getJsonFromEntity(bean, null);
			this.setJsonString(json);
			return SUCCESS;
		}
		@SuppressWarnings("unchecked")
		public String cancleDetail(){
			PageBean bean = cassetteService.cancleDetail(req_id,id);
			String json = JacksonUtil.getJsonFromEntity(bean, null);
			this.setJsonString(json);
			return SUCCESS;
		}
		
		/**
		 * 装配单取消审核
		 * @return
		 */
		@SuppressWarnings("unchecked")
		public String disConfirm(){
			PageBean bean = cassetteService.disConfirm(req_id,emp_id);
			String json = JacksonUtil.getJsonFromEntity(bean, null);
			this.setJsonString(json);
			return SUCCESS;
		
		}
		/**
		 * 检查药盒订单明细
		 * @return
		 */
		@SuppressWarnings("unchecked")
		public String getCheckOrderDetail(){
			PageBean bean=cassetteService.getCheckOrderDetail(id);
			String json = JacksonUtil.getJsonFromEntity(bean, null);
			this.setJsonString(json);
			return SUCCESS;
		}
		/**
		 * 导出装配单excel
		 * @return
		 * @throws UnsupportedEncodingException 
		 */
		
//		@SuppressWarnings("unchecked")
		public InputStream getExportExcelAssemble() throws UnsupportedEncodingException
		{			
			String title = "药盒装配需求表";
			List<Object[]> data_list = cassetteService.getexportExcelAssemble(jsonString);
			
			String[] header = new String[] {"序号","医院名称", "CASID", "数量", "商用名","药品通用名","药品规格", "药品厂家", "高低杯", "羽根", "杯号", "下出口", "挡片","挡片高度","十转电机","剪短", "备注"};
			int[] type = new int[] {ExcelUtil.NUMERIC, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING,ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.NUMERIC, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING};
			
			ExcelUtil eu = new ExcelUtil();
//			String fileTitle =  java.net.URLDecoder.decode(id,"UTF-8");
			eu.fillSheetWithDataList(id, 0, 0, title, header, type, data_list);
			String file = eu.exportToExcelFile(id);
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
		/**
		 * 导订单excel
		 * @return
		 * @throws UnsupportedEncodingException 
		 */
		
//		@SuppressWarnings("unchecked")
		public InputStream getExportExcelOrder() throws UnsupportedEncodingException
		{			
			String title = "订单明细";
			List<Object[]> data_list = cassetteService.getexportExcelOrder(jsonString);
			
			String[] header = new String[] {"序号","申请药品","申请厂家", "申请规格", "药品编号", "商用名","通用名", "药品规格", "厂家", "数量", "是否付费", "药样数", "高低杯","羽根","杯号","下出口","挡片","挡片高度","十转电机","药盒处理结果","药盒发货状态","颜色","CasId"};
			int[] type = new int[] {ExcelUtil.NUMERIC, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.NUMERIC, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING};
			
			ExcelUtil eu = new ExcelUtil();
			eu.fillSheetWithDataList(id, 0, 0, title, header, type, data_list);
			String file = eu.exportToExcelFile(id);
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
		public InputStream getExportCasExcelOrder() throws UnsupportedEncodingException
		{			
			String title = "药盒成品出库表";
			List<Object[]> data_list = cassetteService.getExportCasExcelOrder(jsonString);
			
			String[] header = new String[] {"序号","医院名称", "CASID", "数量", "商品名", "药品通用名","药品规格", "药品厂家", "高低杯", "羽根", "杯号", "下出口", "挡片","挡片高度","十转电机"};
			int[] type = new int[] {ExcelUtil.NUMERIC, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.NUMERIC, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING};
			
			ExcelUtil eu = new ExcelUtil();
			eu.fillSheetWithDataList(id, 0, 0, title, header, type, data_list);
			String file = eu.exportToExcelFile(id);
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
		public String getJsonData()
		{
			return jsonData;
		}
		public void setJsonData(String jsonData)
		{
			this.jsonData = jsonData; 
		}
		public String getJsonData1()
		{
			return jsonData1;
		}
		public void setJsonData1(String jsonData1)
		{
			this.jsonData1 = jsonData1;
		}
		public CassetteOrderDetail getCod()
		{
			return cod;
		}
		public void setCod(CassetteOrderDetail cod)
		{
			this.cod = cod;
		}
		public int getReq_id()
		{
			return req_id;
		}
		public void setReq_id(int reqId)
		{
			req_id = reqId;
		}
		public YhCassetteAssembleInfo getYcai()
		{
			return ycai;
		}
		public void setYcai(YhCassetteAssembleInfo ycai)
		{
			this.ycai = ycai;
		}
		public YhCassetteAssembleDetail getYcad()
		{
			return ycad;
		}
		public void setYcad(YhCassetteAssembleDetail ycad)
		{
			this.ycad = ycad;
		}
		public File getExcel()
		{
			return excel;
		}
		public void setExcel(File excel)
		{
			this.excel = excel;
		}
		
	/**
	 * Tab END
	 */
	
	
	/**
	 * Arron
	 * 1.零件出库
	 * 2.零件入库
	 */
		//获取零件入库表
		private List<YhPartVoucherInfo>	yhpviList;
		private YhPartVoucherInfo yhpvi;
		@SuppressWarnings("unchecked")
		public String getYhPartVoucherIn() {
			Map<String, String> map = new HashMap<String, String>();
			if (null != jsonString && !"".equals(jsonString)) {
				// 将前台传过来的字符串参数放进map里面
				JSONObject jasonObject = null;
				try
				{
					jasonObject = JSONObject.fromObject(jsonString);
				} catch(Exception e)
				{
					e.printStackTrace();
				}
				map = (Map) jasonObject;
			}
			PageBean bean = cassetteService.getYhPartVoucherIn(limit,start,map);
			String json = JacksonUtil.getJsonFromEntity(bean, null);
			this.setJsonString(json);
			return SUCCESS;
		}
		
		//保存零件入库表
		public String saveYhPartVoucherIn() {
			yhpvi = (YhPartVoucherInfo) JacksonUtil.getEntityFromJson(jsonString, YhPartVoucherInfo.class,  "yyyy-MM-dd hh:mm:ss");
			try
			{
				yhpvi.setPart_voucher_id(commonDao.getNewId("max_part_voucher_id"));
//				yhpvi.setPart_voucher_no("LJRK"+commonDao.getNewDateId("max_part_voucher_no","yyMMdd", 2));
				yhpvi.setConfirm_flag("0");
				yhpvi.setLink_id(0);
				int pv_id = yhpvi.getPart_voucher_id();
				cassetteService.saveYhPartVoucherIn(yhpvi);
				setJsonString("{success:true}");
				if (!id.isEmpty()){
					inputYhPartVoucherDetailIn(pv_id,id);
				}
				
			} catch (Exception e)
			{
				setJsonString("{failure:true}");
			}
			return SUCCESS;
		}
		//修改零件入库表
		public String updateYhPartVoucherIn() {
			yhpvi = (YhPartVoucherInfo) JacksonUtil.getEntityFromJson(jsonString, YhPartVoucherInfo.class,  "yyyy-MM-dd hh:mm:ss");
			try
			{
				cassetteService.updateYhPartVoucherIn(yhpvi);
				setJsonString("{success:true}");
			} catch (Exception e)
			{
				setJsonString("{failure:true}");
			}
			return SUCCESS;
		}
		//删除零件入库表
		public String delYhPartVoucherIn() {
			yhpvi = (YhPartVoucherInfo) JacksonUtil.getEntityFromJson(jsonString, YhPartVoucherInfo.class,  "yyyy-MM-dd hh:mm:ss");
			try
			{
				cassetteService.delYhPartVoucherIn(yhpvi);
				setJsonString("{success:true}");
			} catch (Exception e)
			{
				setJsonString("{failure:true}");
			}
			return SUCCESS;
		}
		
		//查询零件入库ID
		public String queryYhPartVoucherInId() {
//			int id = commonDao.getNewId("max_part_voucher_id");
			String id = "LJRK"+commonDao.getNewDateId("max_part_voucher_no","yyMMdd", 2);
			setJsonString("{\"id\":\""+id+"\"}");
			return SUCCESS;
		}
		
		//查询零件出库库ID
		public String queryYhPartVoucherOutId() {
//			int id = commonDao.getNewId("max_part_voucher_id");
			String id = "LJCK"+commonDao.getNewDateId("max_part_voucher_no","yyMMdd", 2);
			setJsonString("{\"id\":\""+id+"\"}");
			return SUCCESS;
		}
		
		private Integer part_voucher_id;
		private String emp_id;
		//确认零件入库存储过程
		@SuppressWarnings("unchecked")
		public String affirmYhPartVoucherInId() {
			PageBean bean = cassetteService.affirmYhPartVoucherInId(part_voucher_id,emp_id);
			String json = JacksonUtil.getJsonFromEntity(bean, null);
			this.setJsonString(json);
			return SUCCESS;
		}
		//确认零件出库存储过程
		@SuppressWarnings("unchecked")
		public String affirmYhPartVoucherOutId() {
			PageBean bean = cassetteService.affirmYhPartVoucherOutId(part_voucher_id,emp_id);
			String json = JacksonUtil.getJsonFromEntity(bean, null);
			this.setJsonString(json);
			return SUCCESS;
		}
		//保存零件出库表
		public String saveYhPartVoucherOut() {
			yhpvi = (YhPartVoucherInfo) JacksonUtil.getEntityFromJson(jsonString, YhPartVoucherInfo.class,  "yyyy-MM-dd hh:mm:ss");
			try
			{
				yhpvi.setPart_voucher_id(commonDao.getNewId("max_part_voucher_id"));
//				yhpvi.setPart_voucher_no("LJCK"+commonDao.getNewDateId("max_part_voucher_no","yyMMdd", 2));
				yhpvi.setConfirm_flag("0");
				yhpvi.setLink_id(0);
				cassetteService.saveYhPartVoucherIn(yhpvi);
				setJsonString("{success:true}");
			} catch (Exception e)
			{
				setJsonString("{failure:true}");
			}
			return SUCCESS;
		}
		
		private List<YhPartVoucherDetail> yhpvdList;
		private YhPartVoucherDetail	yhpvd;
		//查询零件出库详信息
		@SuppressWarnings("unchecked")
		public String queryYhPartVoucherDetailIn() {
			Map<String, Integer> map = new HashMap<String, Integer>();
			if (null != jsonString && !"".equals(jsonString)) {
				// 将前台传过来的字符串参数放进map里面
				JSONObject jasonObject = null;
				try
				{
					jasonObject = JSONObject.fromObject(jsonString);
				} catch(Exception e)
				{
					e.printStackTrace();
				}
				map = (Map) jasonObject;
			}
			PageBean bean = cassetteService.queryYhPartVoucherDetailIn(limit,start,map);
			String json = JacksonUtil.getJsonFromEntity(bean, null);
			this.setJsonString(json);
			return SUCCESS;
		}
		
		//保存零件入库详信息
		public String saveYhPartVoucherDetailIn() {
			yhpvd = (YhPartVoucherDetail) JacksonUtil.getEntityFromJson(jsonString, YhPartVoucherDetail.class,  "yyyy-MM-dd hh:mm:ss");
			try
			{
				yhpvd.setItem_id(commonDao.getMaxSubId("item_id", "dbo.yh_part_voucher_detail","part_voucher_id",yhpvd.getPart_voucher_id()+""));
//				yhpvd.setItem_id(commonDao.getNewId("stor_item_id"));
				cassetteService.saveYhPartVoucherDetailIn(yhpvd);
				setJsonString("{success:true}");
			} catch (Exception e)
			{
				setJsonString("{failure:true}");
			}
			return SUCCESS;
		}
		
		//修改零件入库详信息
		public String updateYhPartVoucherDetailIn() {
			yhpvd = (YhPartVoucherDetail) JacksonUtil.getEntityFromJson(jsonString, YhPartVoucherDetail.class,  "yyyy-MM-dd hh:mm:ss");
			try
			{
				cassetteService.updateYhPartVoucherDetailIn(yhpvd);
				setJsonString("{success:true}");
			} catch (Exception e)
			{
				setJsonString("{failure:true}");
			}
			return SUCCESS;
		}
		//删除零件入库详信息
		public String delYhPartVoucherDetailIn() {
			yhpvd = (YhPartVoucherDetail) JacksonUtil.getEntityFromJson(jsonString, YhPartVoucherDetail.class,  "yyyy-MM-dd hh:mm:ss");
			try
			{
				cassetteService.delYhPartVoucherDetailIn(yhpvd);
				setJsonString("{success:true}");
			} catch (Exception e)
			{
				setJsonString("{failure:true}");
			}
			return SUCCESS;
		}
		
		//获取零件出库表
		@SuppressWarnings("unchecked")
		public String getYhPartVoucherOut() {
			Map<String, String> map = new HashMap<String, String>();
			if (null != jsonString && !"".equals(jsonString)) {
				// 将前台传过来的字符串参数放进map里面
				JSONObject jasonObject = null;
				try
				{
					jasonObject = JSONObject.fromObject(jsonString);
				} catch(Exception e)
				{
					e.printStackTrace();
				}
				map = (Map) jasonObject;
			}
			PageBean bean = cassetteService.getYhPartVoucherOut(limit,start,map);
			String json = JacksonUtil.getJsonFromEntity(bean, null);
			this.setJsonString(json);
			return SUCCESS;
		}
		
		//获取零件可出库数量
		@SuppressWarnings("unchecked")
		public String getYhPartAcctDetailAcctQty() {
			Map<String, String> map = new HashMap<String, String>();
			if (null != jsonString && !"".equals(jsonString)) {
				// 将前台传过来的字符串参数放进map里面
				JSONObject jasonObject = null;
				try
				{
					jasonObject = JSONObject.fromObject(jsonString);
				} catch(Exception e)
				{
					e.printStackTrace();
				}
				map = (Map) jasonObject;
			}
			PageBean bean = cassetteService.getYhPartAcctDetailAcctQty(map);
			String json = JacksonUtil.getJsonFromEntity(bean, null);
			this.setJsonString(json);
			return SUCCESS;
		}
		//零件查重
		@SuppressWarnings("unchecked")
		public String getYhSaveRepeat(){
			Map<String, Object> map = new HashMap<String, Object>();
			if (null != jsonString && !"".equals(jsonString)) {
				// 将前台传过来的字符串参数放进map里面
				JSONObject jasonObject = JSONObject.fromObject(jsonString);
				map = (Map) jasonObject;
			}
			PageBean bean=cassetteService.getYhSaveRepeat(map);
			String json = JacksonUtil.getJsonFromEntity(bean, null);
			this.setJsonString(json);
			return SUCCESS;
		}
		//零件库存查询
		@SuppressWarnings("unchecked")
		public String getYhPartInventoryQuery() {
			Map<String, Object> map = new HashMap<String, Object>();
			if (null != jsonString && !"".equals(jsonString)) {
				// 将前台传过来的字符串参数放进map里面
				JSONObject jasonObject = JSONObject.fromObject(jsonString);
				map = (Map) jasonObject;
			}
			PageBean bean = cassetteService.getYhPartInventoryQuery(limit,start,map);
			String json = JacksonUtil.getJsonFromEntity(bean, null);
			this.setJsonString(json);
			return SUCCESS;
		}
		//零件库存明细查询
		@SuppressWarnings("unchecked")
		public String getYhPartInventoryQueryDetail() {
			Map<String, Object> map = new HashMap<String, Object>();
			if (null != jsonString && !"".equals(jsonString)) {
				// 将前台传过来的字符串参数放进map里面
				JSONObject jasonObject = JSONObject.fromObject(jsonString);
				map = (Map) jasonObject;
			}
			PageBean bean = cassetteService.getYhPartInventoryQueryDetail(limit,start,map);
			String json = JacksonUtil.getJsonFromEntity(bean, null);
			this.setJsonString(json);
			return SUCCESS;
		}
		//导入EXCEL
		public String savePartExcel(){
			
			if(this.excel != null){
				try{
				InputStream in = new FileInputStream(excel);
				XSSFWorkbook workbook=new XSSFWorkbook(in);
				workbook.getNumberOfSheets();
				Sheet oFirstSheet = workbook.getSheetAt(0);
				int rows = oFirstSheet.getLastRowNum()+1;
				YhPartVoucherDetail yhpvd = null;
				XSSFRow hrw=null;
				int newId = Integer.parseInt(id);
				boolean isSuccess = true;
//				System.out.println(newId+"####ddddddddddddd############");
				for (int i = 1; i < rows; i++) {
					hrw = (XSSFRow) oFirstSheet.getRow(i);
					String partSpec = hrw.getCell(2).toString().trim();
					int isPartSpec = cassetteService.getPartSpecCount(partSpec);
					if (isPartSpec == 0){
						isSuccess = false;
						break;
					}
				}
				if (isSuccess){
					for (int i = 1; i < rows; i++) { 
						hrw = (XSSFRow) oFirstSheet.getRow(i);
						yhpvd = new YhPartVoucherDetail();
						yhpvd.setPart_voucher_id(newId);
						yhpvd.setItem_id(commonDao.getMaxSubId("item_id", "dbo.yh_part_voucher_detail","part_voucher_id",newId+""));
						yhpvd.setPart_code(hrw.getCell(1).toString().trim());
						yhpvd.setPart_spec(hrw.getCell(2).toString().trim());
						yhpvd.setPart_desc(hrw.getCell(4).toString().trim());
						yhpvd.setPart_qty(Integer.parseInt(hrw.getCell(3).toString().trim().substring(0,hrw.getCell(3).toString().trim().indexOf("."))));
						cassetteService.saveYhPartVoucherDetailIn(yhpvd);
					}
					setJsonString("{success:true,reqId:"+newId+"}");
				}else{
					setJsonString("{failure:true,message:'存在非法规格零件，请检查导入文件！'}");
				}
				in.close();
			} catch (Exception e) {
				setJsonString("{failure:true}");
				e.printStackTrace();
			}
		}
		return SUCCESS;
		}
		
		
		//查询采购订单ByID
		@SuppressWarnings("unchecked")
		public String queryYhPartPurchaseInfoByID() {
			Map<String, Object> map = new HashMap<String, Object>();
			if (null != jsonString && !"".equals(jsonString)) {
				// 将前台传过来的字符串参数放进map里面
				JSONObject jasonObject = JSONObject.fromObject(jsonString);
				map = (Map) jasonObject;
			}
			PageBean bean = cassetteService.queryYhPartPurchaseInfoByID(limit,start,map);
			String json = JacksonUtil.getJsonFromEntity(bean, null);
			this.setJsonString(json);
			return SUCCESS;
		}
		
		//批量导入零件入库
		public void inputYhPartVoucherDetailIn(Integer pv_id, String id) {
			cassetteService.inputYhPartVoucherDetailIn(pv_id,id);
		}
		
		//导出库存EXCEL
		@SuppressWarnings("unchecked")
		public InputStream getKcExportExcel() throws Exception {
			Map<String, Object> map = new HashMap<String, Object>();
			if (null != jsonString && !"".equals(jsonString)) {
				// 将前台传过来的字符串参数放进map里面
				JSONObject jasonObject = JSONObject.fromObject(jsonString);
				map = (Map) jasonObject;
			}
			List<Object[]> data_list = cassetteService.getYhPartInventoryQueryArr(limit,start,map);
			
			String title = "零件库存表";
			String[] header = new String[] {"零件代码","零件名称", "零件规格", "零件库存量", "单位","最低库存量", "最高库存量"};
			int[] type = new int[] {ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING};
			
			ExcelUtil eu = new ExcelUtil();
			eu.fillSheetWithDataList(id, 0, 0, title, header, type, data_list);
			String file = eu.exportToExcelFile(id);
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
//			Map<String, Object> map = new HashMap<String, Object>();
//			if (null != jsonString && !"".equals(jsonString)) {
//				// 将前台传过来的字符串参数放进map里面
//				JSONObject jasonObject = JSONObject.fromObject(jsonString);
//				map = (Map) jasonObject;
//			}
//			ArrayList<Object[]> list = cassetteService.getYhPartInventoryQueryArr(limit,start,map);
//			String newjson = "零件代码,零件名称,零件规格,零件库存量,单位,最低库存量,最高库存量"+"\n"+"";
//			for (int i =0; i<list.size();i++){
//				int j = list.get(i).length;
//				for (int m=0;m<j;m++){
//					newjson += list.get(i)[m];
//					newjson += ",";
//					System.out.println(list.get(i)[m]);
//				}
//				newjson +="\n";
//			}
//			return new ByteArrayInputStream(newjson.getBytes());
		}
		
		//查询零件规格（级联）
		
		@SuppressWarnings("unchecked")
		public String queryYhPartGGType() {
			Map<String, Object> map = new HashMap<String, Object>();
			if (null != jsonString && !"".equals(jsonString)) {
				// 将前台传过来的字符串参数放进map里面
				JSONObject jasonObject = JSONObject.fromObject(jsonString);
				map = (Map) jasonObject;
			}
			PageBean bean = cassetteService.queryYhPartGGType(limit,start,map);
			String json = JacksonUtil.getJsonFromEntity(bean, null);
			this.setJsonString(json);
			return SUCCESS;
		}
		
		//导出库存明细EXCEL
		@SuppressWarnings("unchecked")
		public InputStream getKcExportDetailExcel() throws Exception {
			Map<String, Object> map = new HashMap<String, Object>();
			if (null != jsonString && !"".equals(jsonString)) {
				// 将前台传过来的字符串参数放进map里面
				JSONObject jasonObject = JSONObject.fromObject(jsonString);
				map = (Map) jasonObject;
			}
			ArrayList<Object[]> list = cassetteService.getYhPartInventoryQueryDetailArr(limit,start,map);
			String newjson = "日期,摘要,业务类型,数量,单位,原始单据号,出入库标识（1：出库，2：入库）,出入库单ID"+"\n"+"";
			for (int i =0; i<list.size();i++){
				int j = list.get(i).length;
				for (int m=0;m<j;m++){
					newjson += list.get(i)[m];
					newjson += ",";
					System.out.println(list.get(i)[m]);
				}
				newjson +="\n";
			}
			return new ByteArrayInputStream(newjson.getBytes());
		}
		public List<YhPartVoucherInfo> getYhpviList() {
			return yhpviList;
		}
		public void setYhpviList(List<YhPartVoucherInfo> yhpviList) {
			this.yhpviList = yhpviList;
		}
		public YhPartVoucherInfo getYhpvi() {
			return yhpvi;
		}
		public void setYhpvi(YhPartVoucherInfo yhpvi) {
			this.yhpvi = yhpvi;
		}
		public List<YhPartVoucherDetail> getYhpvdList() {
			return yhpvdList;
		}
		public void setYhpvdList(List<YhPartVoucherDetail> yhpvdList) {
			this.yhpvdList = yhpvdList;
		}
		public YhPartVoucherDetail getYhpvd() {
			return yhpvd;
		}
		public void setYhpvd(YhPartVoucherDetail yhpvd) {
			this.yhpvd = yhpvd;
		}
	
	/**
	 * Arron END
	 */
	
	
		/**
		 * Bridge
		 * 1.药盒入库
		 * 2.药盒出库
		 */
		private String acct_type;
		private String confirm_bdate;
		private String confirm_edate;
		private String voucher_bdate;
		private String voucher_edate;
		private String confirm_flag;
		private Integer voucher_id;
		private String cas_id;
		private String vane;
		private String casCode;
		private String store_type;
		private XtEmployee	xtemployee;
		private ZdDao zdDao;
		
		@SuppressWarnings("unchecked")
	    public String getCasVoucherInList()
	    {
		PageBean bean = cassetteService.getCasVoucherInList(limit, start,acct_type,hosp_code,voucher_bdate,voucher_edate,store_type,confirm_flag);
		String json = JacksonUtil.getJsonFromEntity(bean, "yyyy-MM-dd HH:mm:ss");
		this.setJsonString(json);
		return SUCCESS;
	    }
		
		@SuppressWarnings("unchecked")
	    public String getCasVoucherOutList()
	    {
		PageBean bean = cassetteService.getCasVoucherOutList(limit, start,acct_type,hosp_code,voucher_bdate,voucher_edate,store_type,confirm_flag);
		String json = JacksonUtil.getJsonFromEntity(bean, "yyyy-MM-dd HH:mm:ss");
		this.setJsonString(json);
		return SUCCESS;
	    }
		
		private List<YhCassetteVoucherDetail> ycvdList;
		private YhCassetteVoucherDetail	ycvd;
		private YhCassetteVoucherInfo ycvi;
		@SuppressWarnings("unchecked")
		public String getCasVoucherIDetailn(){
			Map<String, Integer> map = new HashMap<String, Integer>();
			if (null != jsonString && !"".equals(jsonString)) {
				// 将前台传过来的字符串参数放进map里面
				JSONObject jasonObject = null;
				try
				{
					jasonObject = JSONObject.fromObject(jsonString);
				} catch(Exception e)
				{
					e.printStackTrace();
				}
				map = (Map) jasonObject;
			}
			PageBean bean = cassetteService.getCasVoucherIDetailn(limit,start,map);
			String json = JacksonUtil.getJsonFromEntity(bean, null);
			this.setJsonString(json);
			return SUCCESS;
		}
		
		//获取所有药盒详细信息
		@SuppressWarnings("unchecked")
		public String getCasVoucherDetailAll()
	    {
			Map<String, String> map = new HashMap<String, String>();
			if (null != jsonString && !"".equals(jsonString)) {
				// 将前台传过来的字符串参数放进map里面
				JSONObject jasonObject = null;
				try
				{
					jasonObject = JSONObject.fromObject(jsonString);
				} catch(Exception e)
				{
					e.printStackTrace();
				}
				map = (Map) jasonObject;
			}
			PageBean bean = cassetteService.getCasVoucherDetaiAll(limit, start,map);
			String json = JacksonUtil.getJsonFromEntity(bean, null);
			this.setJsonString(json);
			return SUCCESS;
	    }
		
		@SuppressWarnings("unchecked")
		public String getCasVoucherDetailOut(){
			Map<String, Integer> map = new HashMap<String, Integer>();
			if (null != jsonString && !"".equals(jsonString)) {
				// 将前台传过来的字符串参数放进map里面
				JSONObject jasonObject = null;
				try
				{
					jasonObject = JSONObject.fromObject(jsonString);
				} catch(Exception e)
				{
					e.printStackTrace();
				}
				map = (Map) jasonObject;
			}
			PageBean bean = cassetteService.getCasVoucherDetailOut(limit,start,map);
			String json = JacksonUtil.getJsonFromEntity(bean, null);
			this.setJsonString(json);
			return SUCCESS;
		}
		
		//保存药盒入库详信息
		public String saveYhCasVoucherIn() {
			JSONObject json = JSONObject.fromObject(jsonString);
			json.remove("code");
			json.remove("hosp_name");
			jsonString = json.toString();
			ycvi = (YhCassetteVoucherInfo) JacksonUtil.getEntityFromJson(jsonString, YhCassetteVoucherInfo.class,  "yyyy-MM-dd hh:mm:ss");
			try
			{
				ycvi.setVoucher_id(commonDao.getNewId("max_cassette_voucher_id"));
				//待优化
				ycvi.setVoucher_no("YHRK"+commonDao.getNewDateId("max_cassette_voucher_no", "yyMMdd", 2));
				ycvi.setConfirm_flag("0");	
				cassetteService.saveYhCasVoucherIn(ycvi);
				setJsonString("{success:true}");
			} catch (Exception e)
			{
				e.printStackTrace();
				setJsonString("{failure:true}");
			}
			return SUCCESS;
		}
		
		//保存药盒出库详信息
		public String saveYhCasVoucherOut() {
			JSONObject json = JSONObject.fromObject(jsonString);
			json.remove("code");
			jsonString = json.toString();
			ycvi = (YhCassetteVoucherInfo) JacksonUtil.getEntityFromJson(jsonString, YhCassetteVoucherInfo.class,  "yyyy-MM-dd hh:mm:ss");
			try
			{
				ycvi.setVoucher_id(commonDao.getNewId("max_cassette_voucher_id"));
				//待优化
				int typeTemp = Integer.parseInt(ycvi.getAcct_type());
				ycvi.setVoucher_no("YHCK"+commonDao.getNewDateId("max_cassette_voucher_no", "yyMMdd", 2));
				ycvi.setConfirm_flag("0");	
				cassetteService.saveYhCasVoucherIn(ycvi);//共用，加入出库单
				if (ycvi.getAcct_type().equals("20")){//把订单中的detail加入
					cassetteService.saveYhCasVoucherOut(ycvi.getVoucher_id(),ycvi.getOrder_no(),Integer.toString(typeTemp));
				}
				setJsonString("{success:true}");
			} catch (Exception e)
			{
				e.printStackTrace();
				setJsonString("{failure:true}");
			}
			return SUCCESS;
		}
		
		//修改药盒入库信息
		public String updateYhCasVoucherIn() {
			JSONObject json = JSONObject.fromObject(jsonString);
			int acctType =Integer.parseInt(json.getString("acct_type"));
			if (acctType ==10){
//				String hospCode = json.getString("hosp_code");
//				int asmId = Integer.parseInt(json.getString("asm_id"));
				json.remove("hosp_code");
				json.remove("code");
				jsonString = JacksonUtil.getJsonFromEntity(json, "yyyy-MM-dd hh:mm:ss");
				ycvi = (YhCassetteVoucherInfo) JacksonUtil.getEntityFromJson(jsonString, YhCassetteVoucherInfo.class,  "yyyy-MM-dd hh:mm:ss");
				try
				{
					cassetteService.updateYhCasVoucherIn(ycvi);
					setJsonString("{success:true}");
				} catch (Exception e)
				{
					setJsonString("{failure:true}");
				}
			}else{
				if(!json.get("store_type").equals("2")){
					json.remove("hosp_code");
				}
				json.remove("code");
				jsonString = json.toString();
				ycvi = (YhCassetteVoucherInfo) JacksonUtil.getEntityFromJson(jsonString, YhCassetteVoucherInfo.class,  "yyyy-MM-dd hh:mm:ss");
				try
				{
					cassetteService.updateYhCasVoucherOut(ycvi);
					setJsonString("{success:true}");
				} catch (Exception e)
				{
					setJsonString("{failure:true}");
				}
				return SUCCESS;
			}
			return SUCCESS;
		}
		
		//删除药盒入库信息
		public String delYhCasVoucherIn() {
			JSONObject json = JSONObject.fromObject(jsonString);
			json.remove("hosp_code");
			json.remove("asm_no");
			json.remove("cassette_name");
			json.remove("agency_name");
			json.remove("acct_type_name");
			json.remove("detail_qty");
			jsonString = json.toString();
			ycvi = (YhCassetteVoucherInfo) JacksonUtil.getEntityFromJson(jsonString, YhCassetteVoucherInfo.class,  "yyyy-MM-dd hh:mm:ss");
			try
			{
				cassetteService.delYhCasVoucherIn(ycvi);
				setJsonString("{success:true}");
			} catch (Exception e)
			{
				setJsonString("{failure:true}");
			}
			return SUCCESS;
		}
		
		//添加药盒
		@SuppressWarnings("unchecked")
		public String addYhCasVoucherIn() {
			JSONObject json = JSONObject.fromObject(jsonString);
			String acctType = json.get("acct_type").toString();
			json.remove("cassette_color");
			json.remove("drug_code");
			json.remove("drug_name");
			json.remove("manufacture_name");
			json.remove("agency_name");
			json.remove("acct_type");
			jsonString = json.toString();
			ycvd = (YhCassetteVoucherDetail) JacksonUtil.getEntityFromJson(jsonString, YhCassetteVoucherDetail.class,  "yyyy-MM-dd hh:mm:ss");
//			PageBean bean=cassetteService.updateYhCasVoucherDetail(ycvd.getVoucher_id(),ycvd.getCas_id(),acctType);
//			String jsonString = JacksonUtil.getJsonFromEntity(bean, null);
//			this.setJsonString(jsonString);
			try
			{
				PageBean bean=cassetteService.updateYhCasVoucherDetail(ycvd.getVoucher_id(),ycvd.getCas_id(),acctType);
				List<Object[]> list =bean.getResult();
				Map<String, String> result = new HashMap<String, String>();
				result.put("success", "true");
				result.put("code", (Integer) list.get(0)[0] + "");
				result.put("msg", (String) list.get(0)[1]);
				
				String jsons = JacksonUtil.getJsonFromEntity(result, null);
				this.setJsonString(jsons);
				return SUCCESS;
			} catch (Exception e)
			{
				setJsonString("{failure:true}");
			}
			return SUCCESS;
		}
		
		//入库单删除药盒 delYhCasDetailIn
		public String delYhCasDetailIn() {
			JSONObject json = JSONObject.fromObject(jsonString);
			json.remove("rpm");
			json.remove("id");
			jsonString = json.toString();
			ycvd = (YhCassetteVoucherDetail) JacksonUtil.getEntityFromJson(jsonString, YhCassetteVoucherDetail.class,  "yyyy-MM-dd hh:mm:ss");
			try
			{
				cassetteService.delYhCasDetailIn(ycvd);
				setJsonString("{success:true}");
			} catch (Exception e)
			{
				setJsonString("{failure:true}");
			}
			return SUCCESS;
		}
		
		// 获取药盒出库单详细项列表
		@SuppressWarnings("unchecked")
		public String getYhCassetteVoucherDetailListByVoucherId()
		{
			PageBean bean = cassetteService.getYhCassetteVoucherDetailListByVoucherId(id);
			String json = JacksonUtil.getJsonFromEntity(bean, "yyyy-MM-dd");
			this.setJsonString(json);
			return SUCCESS;
		}
		
		//确认药盒入库存储过程
		@SuppressWarnings("unchecked")
		public String execProcCasConfirm() {
			JSONObject jsonObject = JSONObject.fromObject(jsonString);
			String storeType = jsonObject.get("store_type").toString();
			String currVoucherId = jsonObject.get("voucher_id").toString();
//			String[] obj = jsonString.split("[ ]{1}");
//			for(int i = 0; i < obj.length; i++){
				Integer voucherId = Integer.parseInt(currVoucherId);
				PageBean bean = cassetteService.execProcCasConfirm(voucherId,emp_id,storeType);
				String json = JacksonUtil.getJsonFromEntity(bean, null);
				this.setJsonString(json);
//			}
			return SUCCESS;
		}
		
		@SuppressWarnings("unchecked")
		public String getCasVoucherOrderNo(){
			PageBean bean = cassetteService.getCasVoucherOrderNo(limit, start,acct_type,voucher_bdate,voucher_edate,confirm_flag);
			String json = JacksonUtil.getJsonFromEntity(bean, null);
			this.setJsonString(json);
			return SUCCESS;
		}
		
		//修改药盒入库信息
		public String updateYhCasVoucherOut() {
			JSONObject json = JSONObject.fromObject(jsonString);
			json.remove("hosp_code");
			json.remove("code");
			jsonString = json.toString();
			ycvi = (YhCassetteVoucherInfo) JacksonUtil.getEntityFromJson(jsonString, YhCassetteVoucherInfo.class,  "yyyy-MM-dd hh:mm:ss");
			try
			{
				cassetteService.updateYhCasVoucherOut(ycvi);
				setJsonString("{success:true}");
			} catch (Exception e)
			{
				setJsonString("{failure:true}");
			}
			return SUCCESS;
		}
		
		@SuppressWarnings("unchecked")
	    public String getCasVoucherOrderOutList()
	    {
		PageBean bean = cassetteService.getCasVoucherOutList(limit, start,acct_type,hosp_code,voucher_bdate,voucher_edate,store_type,confirm_flag);
		String json = JacksonUtil.getJsonFromEntity(bean, null);
		this.setJsonString(json);
		return SUCCESS;
	    }
		
		//确认药盒出库存储过程
		@SuppressWarnings("unchecked")
		public String execProcCasOutConfirm() {
			String[] obj = jsonString.split("[ ]{1}");
			for(int i = 0; i < obj.length; i++){
				Integer voucherId = Integer.parseInt(obj[i]);
				PageBean bean = cassetteService.execProcCasOutConfirm(voucherId,emp_id);
				String json = JacksonUtil.getJsonFromEntity(bean, null);
				this.setJsonString(json);
			}
			return SUCCESS;
//			PageBean bean = cassetteService.execProcCasOutConfirm(voucher_id,emp_id);
//			String json = JacksonUtil.getJsonFromEntity(bean, null);
//			this.setJsonString(json);
//			return SUCCESS;
		}
		
		// 获取药盒发货单列表(分页+条件)
		@SuppressWarnings("unchecked")
		public String getYhCassetteShipOrderList()
		{
			PageBean bean = cassetteService.getYhCassetteShipOrderList(limit, start);
			String json = JacksonUtil.getJsonFromEntity(bean, "yyyy-MM-dd");
			this.setJsonString(json);
			return SUCCESS;
		}
		
		@SuppressWarnings("unchecked")
	    public String getCasPurchaseInfoApproved()
	    {
		PageBean bean = cassetteService.getCasPurchaseInfoApprovedList(limit, start);
		String json = JacksonUtil.getJsonFromEntity(bean, null);
		this.setJsonString(json);
		return SUCCESS;
	    }
		
		public String saveCassetteVoucherDetailFromExcel(){
			if(this.excel != null){
				try{
				InputStream in = new FileInputStream(excel);
				XSSFWorkbook workbook=new XSSFWorkbook(in);
				workbook.getNumberOfSheets();
				Sheet oFirstSheet = workbook.getSheetAt(0);
				int rows = oFirstSheet.getLastRowNum()+1;
				YhCassetteVoucherDetail ycvd = null;
				XSSFRow hrw=null;
				
				for (int i = 1; i < rows; i++) {
					hrw = (XSSFRow) oFirstSheet.getRow(i);
					int qty=Integer.parseInt(hrw.getCell(1).toString().trim().substring(0,hrw.getCell(1).toString().trim().indexOf(".")));
					for(int a=0;a<qty;a++){
					ycvd = new YhCassetteVoucherDetail();
					ycvd.setVoucher_id(voucher_id);
					ycvd.setCas_id(casCode+commonDao.getNewDateId("max_cas_id", "yy", 6));
					ycvd.setCas_qty(1);
					ycvd.setCup(hrw.getCell(2).toString().trim());
					ycvd.setVane(hrw.getCell(3).toString().trim());
					String sh = hrw.getCell(4).toString().trim();
					String pp = hrw.getCell(5).toString().trim();
					if (!pp.equals("/")){
						ycvd.setTip(Integer.parseInt(pp.substring(0,pp.indexOf("."))));
					}
					ycvd.setSlidingholder(Integer.parseInt(sh.substring(0,sh.indexOf("."))));
					ycvd.setPartition_plate(hrw.getCell(6).toString().trim());
					cassetteService.saveCassetteVoucherDetailFromExcel(ycvd);
					}
				}
				setJsonString("{success:true}");
				in.close();
			} catch (Exception e) {
				setJsonString("{failure:true}");
				e.printStackTrace();
			}
		}
		return SUCCESS;
		}
		//清理出库导入EXCEL
		public String saveCassetteVoucherDetailCleanFromExcel(){
			if(this.excel != null){
				try{
				InputStream in = new FileInputStream(excel);
				XSSFWorkbook workbook=new XSSFWorkbook(in);
				workbook.getNumberOfSheets();
				Sheet oFirstSheet = workbook.getSheetAt(0);
				int rows = oFirstSheet.getLastRowNum()+1;
				YhCassetteVoucherDetail ycvd = null;
				XSSFRow hrw=null;
				
				for (int i = 1; i < rows; i++) {
					hrw = (XSSFRow) oFirstSheet.getRow(i);
					int qty=Integer.parseInt(hrw.getCell(1).toString().trim().substring(0,hrw.getCell(1).toString().trim().indexOf(".")));
					for(int a=0;a<qty;a++){
					ycvd = new YhCassetteVoucherDetail();
					ycvd.setVoucher_id(voucher_id);
//					ycvd.setCas_id(casCode+commonDao.getNewDateId("max_cas_id", "yy", 6));
					ycvd.setCas_qty(1);
					ycvd.setCup(hrw.getCell(2).toString().trim());
					ycvd.setVane(hrw.getCell(3).toString().trim());
					String sh = hrw.getCell(4).toString().trim();
					String pp = hrw.getCell(5).toString().trim();
					if (!pp.equals("/")){
						ycvd.setTip(Integer.parseInt(pp.substring(0,pp.indexOf("."))));
					}
					ycvd.setSlidingholder(Integer.parseInt(sh.substring(0,sh.indexOf("."))));
					ycvd.setPartition_plate(hrw.getCell(6).toString().trim());
					cassetteService.saveCassetteVoucherDetailFromExcel(ycvd);
					}
				}
				setJsonString("{success:true}");
				in.close();
			} catch (Exception e) {
				setJsonString("{failure:true}");
				e.printStackTrace();
			}
		}
		return SUCCESS;
		}
		
		
		// 添加自由药盒
		@SuppressWarnings("unchecked")
		public String getYhCassetteVoucherDetailOutFreeList()
		{
			if (vane == null){
				vane = "";
			}
			PageBean bean = cassetteService.getYhCassetteVoucherDetailOutFreeList(100, start,vane,casCode,store_type);
			String json = JacksonUtil.getJsonFromEntity(bean, "yyyy-MM-dd");
			this.setJsonString(json);
			return SUCCESS;
		}
		
		@SuppressWarnings("unchecked")
		public String addYhCasVoucherDetailOtherOut() {
			String[] ids = id.split("[ ]{1}");
			ycvd = new  YhCassetteVoucherDetail();
			for(int i = 0; i < ids.length; i++)
			{
				String cas_id = ids[i];
				@SuppressWarnings("unused")
				PageBean bean = cassetteService.addYhCasVoucherDetailOtherOut(voucher_id,cas_id);
			}
			setJsonString("{success:true}");
			return SUCCESS;
		}
		
		//确认药盒出库存储过程
		@SuppressWarnings("unchecked")
		public String execProcCasOutConfirmCancel() {
			PageBean bean = cassetteService.execProcCasOutConfirmCancel(voucher_id,emp_id);
			String json = JacksonUtil.getJsonFromEntity(bean, null);
			this.setJsonString(json);
			return SUCCESS;
		}
		
		//**************************************药盒库存*************************************
		
		private String hosp_code;
		private String date_start;
		private String date_end;
		HospCassetteMachine hospCassetteMachine;
		
		public CassetteOrderInfo getCassetteOrderInfo() {
			return CassetteOrderInfo;
		}
		public void setCassetteOrderInfo(CassetteOrderInfo cassetteOrderInfo) {
			CassetteOrderInfo = cassetteOrderInfo;
		}
		public String getHosp_code() {
			return hosp_code;
		}
		public void setHosp_code(String hospCode) {
			hosp_code = hospCode;
		}
		public String getDate_start() {
			return date_start;
		}
		public void setDate_start(String dateStart) {
			date_start = dateStart;
		}
		public String getDate_end() {
			return date_end;
		}
		public void setDate_end(String dateEnd) {
			date_end = dateEnd;
		}
		public HospCassetteMachine getHospCassetteMachine() {
			return hospCassetteMachine;
		}
		public void setHospCassetteMachine(HospCassetteMachine hospCassetteMachine) {
			this.hospCassetteMachine = hospCassetteMachine;
		}
		
		/**
		 * 获取医院设备简述
		 * @return
		 */
		@SuppressWarnings("unchecked")
		public String getHospMachineDetailsAction()
		{	
			
			Map<String, String> map = new HashMap<String, String>();
			if (null != jsonString && !"".equals(jsonString)) {
				// 将前台传过来的字符串参数放进map里面
				JSONObject jasonObject = null;
				try
				{
					jasonObject = JSONObject.fromObject(jsonString);
				} catch(Exception e)
				{
					e.printStackTrace();
				}
				map = (Map) jasonObject;
			}
			PageBean bean = cassetteService.getHospMachineDetailsService(map);
			String json = JacksonUtil.getJsonFromEntity(bean, null);
			this.setJsonString(json);
			return SUCCESS;
			
		}
		
		/**
		 * 获取医院已有药盒
		 * @return
		 */
		@SuppressWarnings("unchecked")
		public String getHospCassetteDetailsAction()
		{
			PageBean bean = cassetteService.getHospCassetteDetailsService(limit,start,hosp_code);
			String json = JacksonUtil.getJsonFromEntity(bean, null);
			this.setJsonString(json);
			return SUCCESS;
		}
		/**
		 * 获取已发药盒记录
		 */
		@SuppressWarnings("unchecked")
		public String getSendCasListAction()
		{
			PageBean bean = cassetteService.getSendCasListService(limit,start,hosp_code,date_start,date_end);
			String json = JacksonUtil.getJsonFromEntity(bean, null);
			this.setJsonString(json);
			return SUCCESS;
		}
		@SuppressWarnings("unchecked")
		/**
		 * 获取已发药盒记录
		 */
		public String getOrderDetailAction()
		{
			Map<String, Object> map = new HashMap<String, Object>();
			if (null != jsonString && !"".equals(jsonString)) {
				// 将前台传过来的字符串参数放进map里面
				JSONObject jasonObject = JSONObject.fromObject(jsonString);
				map = (Map) jasonObject;
			}
			PageBean bean=cassetteService.getOrderDetailList(limit, start,map);
			String json = JacksonUtil.getJsonFromEntity(bean, null);
			this.setJsonString(json);
			return SUCCESS;
		}
		//药盒库存查询
		@SuppressWarnings("unchecked")
		public String getYhCasInventoryQuery() {
			Map<String, String> map = new HashMap<String, String>();
			if (null != jsonString && !"".equals(jsonString)) {
				// 将前台传过来的字符串参数放进map里面
				JSONObject jasonObject = JSONObject.fromObject(jsonString);
				map = (Map) jasonObject;
			}
			else{
				map.put("cas_id", "");
				map.put("cas_code", "");
				map.put("vane", "");
				map.put("store_type", "");
			}
			PageBean bean = cassetteService.getYhCasInventoryQuery(limit,start,map);
			String json = JacksonUtil.getJsonFromEntity(bean, null);
			this.setJsonString(json);
			return SUCCESS;
		}
		//药盒库存明细查询
		@SuppressWarnings("unchecked")
		public String getYhCasInventoryQueryDetail() {
			Map<String, String> map = new HashMap<String,String>();
			if (null != jsonString && !"".equals(jsonString)) {
				// 将前台传过来的字符串参数放进map里面
				JSONObject jasonObject = JSONObject.fromObject(jsonString);
				map = (Map) jasonObject;
			}
			System.out.println("map.get(cas_code)"+map.get("cas_code"));
			PageBean bean = cassetteService.getYhCasInventoryQueryDetail(limit,start,map);
			String json = JacksonUtil.getJsonFromEntity(bean, null);
			this.setJsonString(json);
			return SUCCESS;
		}
		//导出药盒库存明细EXCEL
		@SuppressWarnings("unchecked")
		public InputStream getYhCasInventoryQueryDetailExcel() throws Exception {
			Map<String, Object> map = new HashMap<String, Object>();
			if (null != jsonString && !"".equals(jsonString)) {
				// 将前台传过来的字符串参数放进map里面
				JSONObject jasonObject = JSONObject.fromObject(jsonString);
				map = (Map) jasonObject;
			}
			ArrayList<Object[]> list = cassetteService.getYhCasInventoryQueryArr(limit,start,map);
			String newjson = "药盒代码,药盒名称,医院名称,高低杯,羽根,杯号,下出口,挡片,药盒库存量"+"\n"+"";
			for (int i =0; i<list.size();i++){
				int j = list.get(i).length;
				for (int m=0;m<j;m++){
					newjson += list.get(i)[m];
					newjson += ",";
//					System.out.println(list.get(i)[m]);
				}
				newjson +="\n";
			}
			return new ByteArrayInputStream(newjson.getBytes());
		}
		// 导出药盒库存明细EXCEL
		@SuppressWarnings("unchecked")
		public InputStream getExportExcelCasInventory() throws UnsupportedEncodingException
		{
			if(null!=jsonString&&!"".equals(jsonString))
			{
				JSONObject jasonObject = JSONObject.fromObject(jsonString);
				conditions = (Map) jasonObject;
			}
			else
				conditions = new HashMap<String, String>();
			
			List<Object[]> data_list = cassetteService.getYhCassetteInventoryForExcel(conditions);
			
			String title = "药盒库存";
			String[] header = new String[] {"序号", "药盒代码", "药盒名称", "医院名称", "高低杯", "羽根", "杯号", "下出口", "挡片", "药盒库存量"};
			int[] type = new int[] {ExcelUtil.NUMERIC,ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.NUMERIC, ExcelUtil.NUMERIC, ExcelUtil.STRING, ExcelUtil.STRING};
			
			ExcelUtil eu = new ExcelUtil();
			eu.fillSheetWithDataList(id, 0, 0, title, header, type, data_list);
			String file = eu.exportToExcelFile(id);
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
		
		//药盒订单
		//复制订单
		private String order_no;
		private String cas_code;

		public String getCas_code() {
			return cas_code;
		}
		public void setCas_code(String casCode) {
			cas_code = casCode;
		}
		//确认药盒入库存储过程
		@SuppressWarnings("unchecked")
		public String execCasOrderDetailCopy() {
			PageBean bean = cassetteService.execCasOrderDetailCopy(order_no,cas_code,req_id);
			String json = JacksonUtil.getJsonFromEntity(bean, null);
			this.setJsonString(json);
			return SUCCESS;
		}
		/**
		 * 导订单excel
		 * @return
		 * @throws UnsupportedEncodingException 
		 */
		@SuppressWarnings("unchecked")
		public InputStream getExportExcelCasOrderInfo() throws UnsupportedEncodingException
		{			
			if(null!=jsonString&&!"".equals(jsonString))
			{
				JSONObject jasonObject = JSONObject.fromObject(jsonString);
				conditions = (Map) jasonObject;
			}
			else
				conditions = new HashMap<String, String>();
			String title = "订单汇总";
			List<Object[]> data_list = cassetteService.getExportExcelOrderInfo(conditions);
			String[] header = new String[] {"订单编号","医院","机器数量", "颜色", "类型", "药盒数量","订单日期", "订单人", "药样提供日期", "药样数", "OEM", "审核状态", "订单状态","制单人","预计发货日期","实际发货日期","备注"};
			int[] type = new int[] {ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING};
			
			ExcelUtil eu = new ExcelUtil();
			eu.fillSheetWithDataList(id, 0, 0, title, header, type, data_list);
			String file = eu.exportToExcelFile(id);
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
		
		//药盒发货
		// 导出药盒发货明细EXCEL
		@SuppressWarnings("unchecked")
		public InputStream getExportExcelCasShipDetail() throws UnsupportedEncodingException
		{
			if(null!=jsonString&&!"".equals(jsonString))
			{
				JSONObject jasonObject = JSONObject.fromObject(jsonString);
				conditions = (Map) jasonObject;
			}
			else
				conditions = new HashMap<String, String>();
			
			List<Object[]> data_list = cassetteService.getYhCasShipDetailForExcel(conditions);
			
			String title = "药盒发货详情";
			String[] header = new String[] {"行号", "药盒代码", "数量", "商用名", "通用名", "规格","厂家","高低杯","羽根", "杯号", "下出口", "挡片","十转电机", "备注"};
			int[] type = new int[] {ExcelUtil.NUMERIC,ExcelUtil.STRING, ExcelUtil.NUMERIC, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.NUMERIC,ExcelUtil.NUMERIC, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING};
			ExcelUtil eu = new ExcelUtil();
			eu.fillSheetWithDataList(id, 0, 0, title, header, type, data_list);
			String file = eu.exportToExcelFile(id);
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
		
		//零件出入库汇总
		@SuppressWarnings("unchecked")
		public String getCasPartInOutCollectList() {
			Map<String, String> map = new HashMap<String,String>();
			if (null != jsonString && !"".equals(jsonString)) {
				// 将前台传过来的字符串参数放进map里面
				JSONObject jasonObject = JSONObject.fromObject(jsonString);
				map = (Map) jasonObject;
			}
			PageBean bean = cassetteService.getCasPartInOutCollectList(limit,start,map);
			String json = JacksonUtil.getJsonFromEntity(bean, null);
			this.setJsonString(json);
			return SUCCESS;
		}
		
		//药盒装配汇总
		@SuppressWarnings("unchecked")
		public String getCasAsmCollectList() {
			Map<String, String> map = new HashMap<String,String>();
			if (null != jsonString && !"".equals(jsonString)) {
				// 将前台传过来的字符串参数放进map里面
				JSONObject jasonObject = JSONObject.fromObject(jsonString);
				map = (Map) jasonObject;
			}
			PageBean bean = cassetteService.getCasAsmCollectList(limit,start,map);
			String json = JacksonUtil.getJsonFromEntity(bean, null);
			this.setJsonString(json);
			return SUCCESS;
		}
		
		//零件出入库汇总
		@SuppressWarnings("unchecked")
		public InputStream getExportExcelPartInOutCollect() throws UnsupportedEncodingException
		{
			if(null!=jsonString&&!"".equals(jsonString))
			{
				JSONObject jasonObject = JSONObject.fromObject(jsonString);
				conditions = (Map) jasonObject;
			}
			else
				conditions = new HashMap<String, String>();
			
			List<Object[]> data_list = cassetteService.getCasPartInOutCollectListForExcel(conditions);
			
			String title = "零件出入库汇总详情";
			String[] header = new String[] {"零件编码", "零件名称", "零件规格", "1月入", "1月出", "2月入", "2月出", "3月入", "3月出", "4月入", "4月出", "5月入", "5月出", "6月入", "6月出", "7月入", "7月出", "8月入", "8月出", "9月入", "9月出", "10月入", "10月出", "11月入", "11月出", "12月入", "12月出"};
			int[] type = new int[] {ExcelUtil.NUMERIC,ExcelUtil.STRING,ExcelUtil.STRING,ExcelUtil.NUMERIC,ExcelUtil.NUMERIC,ExcelUtil.NUMERIC,ExcelUtil.NUMERIC,ExcelUtil.NUMERIC,ExcelUtil.NUMERIC,ExcelUtil.NUMERIC,ExcelUtil.NUMERIC,ExcelUtil.NUMERIC,ExcelUtil.NUMERIC,ExcelUtil.NUMERIC,ExcelUtil.NUMERIC,ExcelUtil.NUMERIC,ExcelUtil.NUMERIC,ExcelUtil.NUMERIC,ExcelUtil.NUMERIC,ExcelUtil.NUMERIC,ExcelUtil.NUMERIC,ExcelUtil.NUMERIC,ExcelUtil.NUMERIC,ExcelUtil.NUMERIC,ExcelUtil.NUMERIC,ExcelUtil.NUMERIC,ExcelUtil.NUMERIC};
			ExcelUtil eu = new ExcelUtil();
			eu.fillSheetWithDataList(id, 0, 0, title, header, type, data_list);
			String file = eu.exportToExcelFile(id);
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
		
		//药盒装配汇总
		@SuppressWarnings("unchecked")
		public String getCasAsmCollectDetail() {
			Map<String, String> map = new HashMap<String,String>();
			if (null != jsonString && !"".equals(jsonString)) {
				// 将前台传过来的字符串参数放进map里面
				JSONObject jasonObject = JSONObject.fromObject(jsonString);
				map = (Map) jasonObject;
			}
			PageBean bean = cassetteService.getCasAsmCollectDetail(limit,start,map);
			String json = JacksonUtil.getJsonFromEntity(bean, null);
			this.setJsonString(json);
			return SUCCESS;
		}
		
		//药盒装配汇总
		@SuppressWarnings("unchecked")
		public InputStream getExportExcelCasAsmCollectDetail() throws UnsupportedEncodingException
		{
			if(null!=jsonString&&!"".equals(jsonString))
			{
				JSONObject jasonObject = JSONObject.fromObject(jsonString);
				conditions = (Map) jasonObject;
			}
			else
				conditions = new HashMap<String, String>();
			
			List<Object[]> data_list = cassetteService.getCasAsmCollectListForExcel(conditions);
			
			String title = "药盒装配汇总详情";
			String[] header = new String[] {"医院编号", "医院", "装配单数", "药盒总数"};
			int[] type = new int[] {ExcelUtil.NUMERIC,ExcelUtil.STRING,ExcelUtil.NUMERIC,ExcelUtil.NUMERIC};
			ExcelUtil eu = new ExcelUtil();
			eu.fillSheetWithDataList(id, 0, 0, title, header, type, data_list);
			String file = eu.exportToExcelFile(id);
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
		
		//获取所有order_no
		@SuppressWarnings("unchecked")
		public String getCasVoucherOutOrderNo() {
			Map<String, Object> map = new HashMap<String, Object>();
			if (null != jsonString && !"".equals(jsonString)) {
				// 将前台传过来的字符串参数放进map里面
				JSONObject jasonObject = JSONObject.fromObject(jsonString);
				map = (Map) jasonObject;
			}
			PageBean bean=cassetteService.getCasVoucherOutOrderNo(map);
			String json = JacksonUtil.getJsonFromEntity(bean, null);
			this.setJsonString(json);
			return SUCCESS;
		}
		
		//发货信息邮件通知
		@SuppressWarnings("unchecked")
		public String cassetteShipForEmail(String email){
			List<Object[]> list = cassetteService.getCassetteShipForEmail(id);
			JSONArray json = JSONArray.fromObject(list);
			MailSenderInfo mailInfo = new MailSenderInfo();
			mailInfo.setMailServerHost("smtp.xydy-pas.cn");
			mailInfo.setMailServerPort("25");
			mailInfo.setValidate(true);
			mailInfo.setUserName("bridge.wang@xydy-pas.cn");
			mailInfo.setPassword("Bx2820698");
			mailInfo.setFromAddress("bridge.wang@xydy-pas.cn");
			// mailInfo.setToAddress("627095568@qq.com");
			
			String to[] = {email};
			// String to[] = { "helen.zhang@xydy-pas.cn",
			// "mark.li@xydy-pas.cn","aircraft.dong@xydy-pas.cn" };
			mailInfo.setToAddresses(to);
			SimpleDateFormat sdf = new SimpleDateFormat("yyyy年MM月dd日");
			Calendar c = Calendar.getInstance();
			c.set(Calendar.MONTH, Calendar.MONTH - 1);
			String last = sdf.format(c.getTime());
			String now = sdf.format(new Date(System.currentTimeMillis()));
			mailInfo.setSubject(list.get(0)[15].toString()+"的药盒发货单已发货");
			List arrList = JSONArray.toList(json);
			String html = "<!DOCTYPE html>";
			html += "<html><head><meta http-equiv=\"Content-Type\" content=\"text/html; charset=UTF-8\">";
			html += "<title>Insert title here</title>";
			html += "</head><body>";
			html += "<div style=\"width:800px;height:400px;margin:50px auto;\">";
			html += "<table><th>药盒发货单</th><tr><td>客户名称：</td><td>"+list.get(0)[15].toString()+"</td><td>发货单号：</td><td>"+list.get(0)[13].toString()+"</td><td>发货日期：</td><td>"+list.get(0)[16].toString().substring(0, 10)+"</td></tr>";
			html += "<tr><td>订单日期：</td><td>"+list.get(0)[18].toString().substring(0, 10)+"</td><td>订单编号：</td><td>"+list.get(0)[17].toString()+"</td><td>订单药盒数量：</td><td>"+list.get(0)[23].toString()+"</td></tr>";
			html += "<tr><td>快递单号：</td><td>"+list.get(0)[19].toString()+"</td><td>工程师：</td><td>"+list.get(0)[21].toString()+"</td><td>药盒颜色：</td><td>"+list.get(0)[7].toString()+"</td></tr></table>";
			html += "<table border=\"1\" cellspacing=\"0\"><th>本次发货明细</th>";
			html += "<tr><td><strong>药盒ID</strong></td><td><strong>药品通用名</strong></td><td style=\"width=100px\"><strong>药品规格</strong></td><td><strong>药品厂家</strong></td><td><strong>药盒数量</strong></td><td><strong>药盒型号</strong></td><td><strong>十转标识</strong></td><td><strong>药盒备注</strong></td></tr>";
			for (int i = 0; i < arrList.size(); i++) {
				String arrStr = arrList.get(i).toString();
				String[] detail = arrStr.substring(1, arrStr.length() - 1).split(
						",");
				html += "<tr>";
				html += "<td>" + detail[5] + "</td>";
				html += "<td>" + detail[2] + "</td>";
				html += "<td>" + detail[3] + "</td>";
				html += "<td>" + detail[4] + "</td>";
				html += "<td>" + detail[12] + "</td>";
				html += "<td>" + detail[8] + "</td>";
				html += "<td>" + detail[9] + "</td>";
				html += "<td>" + detail[11] + "</td>";
				html += "</tr>";
			}
			html += "</table>";
			html += "第 "+list.get(0)[12].toString()+" 次发货 本次发货数量： "+list.get(0)[24].toString()+" 个 已发货数量： "+list.get(0)[25].toString()+" 个 未发货数量： "+list.get(0)[26].toString()+" 个 不能制作数量： "+list.get(0)[27].toString()+" 个";
			html += "</div>";
			html += "</body></html>";
			mailInfo.setContent(html);
			SimpleMailSender sms = new SimpleMailSender();
			// sms.se\ndTextMail(mailInfo);
			// sms.sendHtmlMail(mailInfo);
			sms.sendHtmlMails(mailInfo);
			return SUCCESS;
		}
		
		//查询药盒发货信息用于邮件通知
		
		
		public Integer getPart_voucher_id() {
			return part_voucher_id;
		}
		public void setPart_voucher_id(Integer partVoucherId) {
			part_voucher_id = partVoucherId;
		}
		public String getEmp_id() {
			return emp_id;
		}
		public void setEmp_id(String empId) {
			emp_id = empId;
		}
		public void setCasorderdetail(CassetteOrderDetail casorderdetail)
		{
			this.casorderdetail = casorderdetail;
		}
		public CassetteOrderDetail getCasorderdetail()
		{
			return casorderdetail;
		}
		public int[] getItemids()
		{
			return itemids;
		}
		public void setItemids(int[] itemids)
		{
			this.itemids = itemids;
		}
		
		public String getAcct_type() {
			return acct_type;
		}
		public void setAcct_type(String acctType) {
			acct_type = acctType;
		}
		public String getConfirm_bdate() {
			return confirm_bdate;
		}
		public void setConfirm_bdate(String confirmBdate) {
			confirm_bdate = confirmBdate;
		}
		public String getConfirm_edate() {
			return confirm_edate;
		}
		public void setConfirm_edate(String confirmEdate) {
			confirm_edate = confirmEdate;
		}
		public String getConfirm_flag() {
			return confirm_flag;
		}
		public void setConfirm_flag(String confirmFlag) {
			confirm_flag = confirmFlag;
		}
		public List<YhCassetteVoucherDetail> getYcvdList() {
			return ycvdList;
		}
		public void setYcvdList(List<YhCassetteVoucherDetail> ycvdList) {
			this.ycvdList = ycvdList;
		}
		public YhCassetteVoucherDetail getYcvd() {
			return ycvd;
		}
		public void setYcvd(YhCassetteVoucherDetail ycvd) {
			this.ycvd = ycvd;
		}
		public YhCassetteVoucherInfo getYcvi() {
			return ycvi;
		}
		public void setYcvi(YhCassetteVoucherInfo ycvi) {
			this.ycvi = ycvi;
		}
		public Integer getVoucher_id() {
			return voucher_id;
		}
		public void setVoucher_id(Integer voucherId) {
			voucher_id = voucherId;
		}
		public String getCas_id() {
			return cas_id;
		}
		public void setCas_id(String casId) {
			cas_id = casId;
		}
		public String getVane() {
			return vane;
		}
		public void setVane(String vane) {
			this.vane = vane;
		}
		public String getCasCode() {
			return casCode;
		}
		public void setCasCode(String casCode) {
			this.casCode = casCode;
		}
		public String getVoucher_bdate() {
			return voucher_bdate;
		}
		public void setVoucher_bdate(String voucherBdate) {
			voucher_bdate = voucherBdate;
		}
		public String getVoucher_edate() {
			return voucher_edate;
		}
		public void setVoucher_edate(String voucherEdate) {
			voucher_edate = voucherEdate;
		}
		public String getOrder_no() {
			return order_no;
		}
		public void setOrder_no(String orderNo) {
			order_no = orderNo;
		}
		public String getStore_type() {
			return store_type;
		}
		public void setStore_type(String storeType) {
			store_type = storeType;
		}
		public XtEmployee getXtemployee() {
			return xtemployee;
		}
		public void setXtemployee(XtEmployee xtemployee) {
			this.xtemployee = xtemployee;
		}
		public ZdDao getZdDao() {
			return zdDao;
		}
		public void setZdDao(ZdDao zdDao) {
			this.zdDao = zdDao;
		}
		/**
		 * Bridge END
		 */


		/**
	 	* Pumbaa
		 * 药盒发货
		 */
		private YhCassetteShipInfo shipinfo;
		private YhCassetteShipDetail shipdetail;
	
		// 获取药盒发货单列表(分页+条件)
		@SuppressWarnings("unchecked")
		public String getYhCassetteShipInfoPage()
		{
			if(null!=jsonString&&!"".equals(jsonString))
			{
				JSONObject jasonObject = JSONObject.fromObject(jsonString);
				conditions = (Map) jasonObject;
			}
			else
				conditions = new HashMap<String, String>();
			
			PageBean bean = cassetteService.getYhCassetteShipInfoPage(limit, start, conditions);
			String json = JacksonUtil.getJsonFromEntity(bean, "yyyy-MM-dd");
			this.setJsonString(json);
			return SUCCESS;
		}
	
		// 保存药盒发货单
		public String saveYhCassetteShipInfo() throws ParseException
		{
			shipinfo = (YhCassetteShipInfo) JacksonUtil.getEntityFromJson(jsonString,YhCassetteShipInfo.class, "yyyy-MM-dd");
	
			shipinfo.setShip_id(commonDao.getNewId("max_cas_shipinfo_id") + "");
			String id = "S" + commonDao.getNewDateId("max_cas_shipinfo_no", "yyMMdd", 2);
			shipinfo.setShip_no(id);			
			if (shipinfo.getShip_date()==null){
				shipinfo.setShip_date(new Date());
			}
			cassetteService.saveYhCassetteShipInfo(shipinfo);
			
			// 根据发货单ID获得订单药盒详细
			List<Object[]> objects = cassetteService.getYhCassetteOrderDetailListByShipId(shipinfo.getShip_id());
//			List<Object[]> objects = cassetteService.getYhCassetteOrderDetailListByShipId("2143");			
			shipdetail = new YhCassetteShipDetail();
			// 订单药盒信息转换为发货单药盒信息 并 保存
			for(int i = 0; i < objects.size(); i++)
			{
				shipdetail.setShip_id(shipinfo.getShip_id());
				shipdetail.setItem_id(commonDao.getMaxSubId("item_id", "yh_cassette_ship_detail", "ship_id", shipinfo.getShip_id()));
				shipdetail.setDrug_code((String) objects.get(i)[7]);
				shipdetail.setCas_id((String) objects.get(i)[17]);
				shipdetail.setCas_code((String) objects.get(i)[10]);
				shipdetail.setCas_spec((String) objects.get(i)[11]);
				shipdetail.setCas_rpm((String) objects.get(i)[16]);
				shipdetail.setCas_qty((Integer) objects.get(i)[5]);
				shipdetail.setCas_remark("");//(String) objects.get(i));
				shipdetail.setOrder_item_id((Integer) objects.get(i)[1]);
				// 订单中cas_result为1：可以制作，2：需要药样，3：下批制作，4：不能制作
				// 订单中ship_status为0：未装配，2：已装配，3：发货完成
				// 发货单中ship_status为1：本次发货，2：下次发货，3：不能制作
				String caseresult = (String) objects.get(i)[8];
				String shipstatus = (String) objects.get(i)[9];
				if("4".equals(caseresult))
				{
					shipdetail.setShip_status("3");
					shipdetail.setCas_qty(0);
				}
				else
				{
					if("0".equals(shipstatus))
						shipdetail.setShip_status("2");
					if("1".equals(shipstatus))
						shipdetail.setShip_status("1");
				}
				
				cassetteService.saveYhCassetteShipDetail(shipdetail);
			}
			
			setJsonString("{success:true}");
			return SUCCESS;
		}
	
		// 修改药盒发货单
		public String updateYhCassetteShipInfo()
		{
			shipinfo = (YhCassetteShipInfo) JacksonUtil.getEntityFromJson(jsonString,YhCassetteShipInfo.class, "yyyy-MM-dd");
			
			cassetteService.updateYhCassetteShipInfo(shipinfo);
			setJsonString("{success:true}");
			
			return SUCCESS;
		}
	
		// 删除药盒发货单
		public String delYhCassetteShipInfo()
		{
			shipinfo = (YhCassetteShipInfo) JacksonUtil.getEntityFromJson(jsonString,YhCassetteShipInfo.class, "yyyy-MM-dd");
			
			cassetteService.delYhCassetteShipDetail(shipinfo.getShip_id());
			cassetteService.delYhCassetteShipInfo(shipinfo);
			
			setJsonString("{success:true}");
			return SUCCESS;
		}
		
		
		// 获取药盒发货单详细项列表
		@SuppressWarnings("unchecked")
		public String getYhCassetteShipDetailList()
		{
			PageBean bean = cassetteService.getYhCassetteShipDetailListByShipId(id);
			String json = JacksonUtil.getJsonFromEntity(bean, "yyyy-MM-dd");
			this.setJsonString(json);
			return SUCCESS;
		}
		
		// 保存药盒发货单详细项
		public String saveYhCassetteShipDetail()
		{
			JSONObject jasonObject = JSONObject.fromObject(jsonString);
			String shipid = (String) jasonObject.get("shipid");
			String voucherid = (String) jasonObject.get("voucherid");
			String[] ids = id.split("[ ]{1}");
			List<Object[]> objects;
			shipdetail = new YhCassetteShipDetail();
			for(int i = 0; i < ids.length; i++)
			{
				objects = cassetteService.getYhCassetteVoucherDetailByVoucherIdAndCasId(voucherid, ids[i]);
				
				shipdetail.setShip_id(shipid);
				shipdetail.setItem_id(commonDao.getMaxSubId("item_id", "yh_cassette_ship_detail", "ship_id", shipid));
				shipdetail.setDrug_code((String) objects.get(0)[9]);
				shipdetail.setCas_id((String) objects.get(0)[3]);
				shipdetail.setCas_code((String) objects.get(0)[2]);
				shipdetail.setCas_spec((String) objects.get(0)[7]);
				shipdetail.setCas_rpm((String) objects.get(0)[8]);
				shipdetail.setCas_qty((Integer) objects.get(0)[5]);
				shipdetail.setCas_remark((String) objects.get(0)[6]);
				shipdetail.setOrder_item_id(null);//(Integer) objects.get(0)[1]);
				shipdetail.setShip_status("1");
				
				cassetteService.saveYhCassetteShipDetail(shipdetail);
			}
	
			setJsonString("{success:true}");
			return SUCCESS;
		}
		
		// 修改药盒发货单详细项的发货状态
		@SuppressWarnings("unchecked")
		public String updateYhCassetteShipDetail()
		{
			Map<String, String> params = (Map<String, String>) JSONObject.fromObject(jsonString);
			
			cassetteService.updateYhCassetteShipDetail(params);
			
			setJsonString("{success:true}");
			return SUCCESS;
		}
	
		// 删除药盒发货单详细项
		public String delYhCassetteShipDetail()
		{
			shipdetail = (YhCassetteShipDetail) JacksonUtil.getEntityFromJson(jsonString,YhCassetteShipDetail.class, "yyyy-MM-dd");
			
			cassetteService.delYhCassetteShipDetail(shipdetail);
			setJsonString("{success:true}");
			return SUCCESS;
		}
		
		// 获取将要发货订单信息列表
		@SuppressWarnings("unchecked")
		public String getOrderSummaryToShipList()
		{
			PageBean bean = cassetteService.getOrderSummaryToShipList();
			String json = JacksonUtil.getJsonFromEntity(bean, "yyyy-MM-dd");
			this.setJsonString(json);
			return SUCCESS;
		}
		
		// 根据医院获取出库单ID列表
		@SuppressWarnings("unchecked")
		public String getVoucherIdListByAgencyId()
		{
			PageBean bean = cassetteService.getVoucherIdListByAgencyId(id);
			String json = JacksonUtil.getJsonFromEntity(bean, "yyyy-MM-dd");
			this.setJsonString(json);
			return SUCCESS;
		}
		
		// 获取最新的发货单ID（日期型）
		public String getNewestShipInfoID()
		{
			String id = "S" + commonDao.getNewDateId("max_cas_shipinfo_no", "yyMMdd", 2);
			Map<String, String> result = new HashMap<String, String>();
			result.put("success", "true");
			result.put("id", id);
			setJsonString(JacksonUtil.getJsonFromEntity(result, null));
			
			return SUCCESS;
		}
		
		// 执行确认发货单存储过程
		public String execProcShipConfirm()
		{
			//微信通知
			//通过ID获取CODE
			String emp_code = cassetteService.getEmpByShipInfo(id);
			XtEmployee xe = zdDao.getEmployee(emp_code);
			String contact_weichat_no = xe.getContact_weichat_no();
			if (contact_weichat_no!=null && !"".equals(contact_weichat_no) ){
				MessageUtil.sendCassetteShip(contact_weichat_no, id);
				log.info("用户："+xe.getName()+"药盒发货微信通知成功");
			}else{
				log.info("用户："+xe.getName()+"的微信号有误");
			}
			cassetteShipForEmail(xe.getContact_email());
			
			List<Object[]> r = cassetteService.execProcShipConfirm(id, code);
			Map<String, String> result = new HashMap<String, String>();
			result.put("success", "true");
			result.put("code", (Integer) r.get(0)[0] + "");
			result.put("msg", (String) r.get(0)[1]);
			
			String json = JacksonUtil.getJsonFromEntity(result, null);
			this.setJsonString(json);
			return SUCCESS;
		}
		
		// 医院发货汇总明细列表(分页+条件)
		@SuppressWarnings("unchecked")
		public String getYhCassetteHospShipLogPage()
		{
			if(null!=jsonString&&!"".equals(jsonString))
			{
				JSONObject jasonObject = JSONObject.fromObject(jsonString);
				conditions = (Map) jasonObject;
			}
			else
				conditions = new HashMap<String, String>();
			
			PageBean bean = cassetteService.getYhCassetteHospShipLogPage(limit, start, conditions);
			String json = JacksonUtil.getJsonFromEntity(bean, "yyyy-MM-dd");
			this.setJsonString(json);
			return SUCCESS;
		}
		// 医院发货汇总明细导出Excel
		@SuppressWarnings("unchecked")
		public InputStream getExportExcelHospShipLog() throws UnsupportedEncodingException
		{
			String title = "医院发货记录";
			if(null!=jsonString&&!"".equals(jsonString))
			{
				JSONObject jasonObject = JSONObject.fromObject(jsonString);
				conditions = (Map) jasonObject;
				
				title = conditions.get("hosp_code_ref") + "发货记录（" + conditions.get("ship_date_begin") + "  --  " + conditions.get("ship_date_end") + "）";
			}
			else
				conditions = new HashMap<String, String>();
			
			List<Object[]> data_list = cassetteService.getYhCassetteHospShipLogForExcel(conditions);
			
			String[] header = new String[] {"序号", "发货日期", "医院名称", "订单编号", "订单类型", "药盒颜色", "药盒ID", "数量", "药品通用名", "药品规格", "药品厂家", "高低杯", "羽根", "杯号", "下出口", "挡片", "十转电机", "备注"};
			int[] type = new int[] {ExcelUtil.NUMERIC, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.NUMERIC, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING};
			
			ExcelUtil eu = new ExcelUtil();
			eu.fillSheetWithDataList(id, 0, 0, title, header, type, data_list);
			String file = eu.exportToExcelFile(id);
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
		
		public YhCassetteShipInfo getShipinfo()
		{
			return shipinfo;
		}
		public void setShipinfo(YhCassetteShipInfo shipinfo)
		{
			this.shipinfo = shipinfo;
		}
		public YhCassetteShipDetail getShipdetail()
		{
			return shipdetail;
		}
		public void setShipdetail(YhCassetteShipDetail shipdetail)
		{
			this.shipdetail = shipdetail;
		}

		private Integer invoiceId;
		private Integer claimId;
		
		
		public Integer getInvoiceId()
		{
			return invoiceId;
		}
		public void setInvoiceId(Integer invoiceId)
		{
			this.invoiceId = invoiceId;
		}
		public Integer getClaimId()
		{
			return claimId;
		}
		public void setClaimId(Integer claimId)
		{
			this.claimId = claimId;
		}
		public String saveCasInvoiceNotice() {
			YhCassetteInvoice yci = (YhCassetteInvoice) JacksonUtil.getEntityFromJson(jsonString, YhCassetteInvoice.class,  "yyyy-MM-dd hh:mm:ss");
			cassetteService.saveCasInvoiceNotice(yci);
			setJsonString("{success:true}");
			return SUCCESS;
		}
		public String cancleCasInvoiceNotice() {
			cassetteService.cancleCasInvoiceNotice(invoiceId);
			setJsonString("{success:true}");
			return SUCCESS;
		}
		
		public String confirmAcct() {
			FYRemitClaim claim = (FYRemitClaim) JacksonUtil.getEntityFromJson(jsonString, FYRemitClaim.class,  "yyyy-MM-dd hh:mm:ss");
			cassetteService.saveYHRemit(claim);
			setJsonString("{success:true}");
			return SUCCESS;
		}
		public String cancleAcct() {
			cassetteService.cancleAcct(claimId);
			setJsonString("{success:true}");
			return SUCCESS;
		}
		// 付费药盒开票回款(分页+条件)
		@SuppressWarnings("unchecked")
		public String getFeeCas()
		{
			if(null!=jsonString&&!"".equals(jsonString))
			{
				JSONObject jasonObject = JSONObject.fromObject(jsonString);
				conditions = (Map) jasonObject;
			}
			else
				conditions = new HashMap<String, String>();
			
			PageBean bean = cassetteService.getFeeCas(limit, start, conditions);
			String json = JacksonUtil.getJsonFromEntity(bean, "yyyy-MM-dd");
			this.setJsonString(json);
			return SUCCESS;
		}
		
		
		// 付费药盒明细导出Excel
		@SuppressWarnings("unchecked")
		public InputStream getExportExcelFeeYH() throws UnsupportedEncodingException
		{
			String title = "付费药盒记录";
			if(null!=jsonString&&!"".equals(jsonString))
			{
				JSONObject jasonObject = JSONObject.fromObject(jsonString);
				conditions = (Map) jasonObject;
				
				title = conditions.get("hosp_code_ref") + "记录（" + conditions.get("startDate") + "  --  " + conditions.get("endDate") + "）";
			}
			else
				conditions = new HashMap<String, String>();
			
			List<Object[]> data_list = cassetteService.getFeeYhForExcel(conditions);
			
			String[] header = new String[] {"订单号", "医院名称", "订单日期", "药盒ID", "药盒价格","商品名", "通用名", "规格", "厂商","是否开票","是否回款","付款人"};
			int[] type = new int[] {ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.NUMERIC, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING};
			
			ExcelUtil eu = new ExcelUtil();
			eu.fillSheetWithDataList(id, 0, 0, title, header, type, data_list);
			String file = eu.exportToExcelFile(id);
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
		
		// 药盒发货细导出Excel
//		@SuppressWarnings("unchecked")
//		public InputStream getExportExcelShipDetail() throws UnsupportedEncodingException
//		{
//			String title = "药盒发货记录";
//			if(null!=jsonString&&!"".equals(jsonString))
//			{
//				JSONObject jasonObject = JSONObject.fromObject(jsonString);
//				conditions = (Map) jasonObject;
//				
//				title = "药盒发货记录（" + conditions.get("startDate") + "  --  " + conditions.get("endDate") + "）";
//			}
//			else
//				conditions = new HashMap<String, String>();
//			
//			List<Object[]> data_list = cassetteService.getexportExcelShipDetail(conditions);
//			
//			String[] header = new String[] {"订单号", "发货/返回时间", "发货/返回状态", "药盒数量", "药盒颜色"};
//			int[] type = new int[] {ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING};
//			
//			ExcelUtil eu = new ExcelUtil();
//			eu.fillSheetWithDataList(id, 0, 0, title, header, type, data_list);
//			String file = eu.exportToExcelFile(id);
//			InputStream is = null;
//			byte[] b = null;
//			try
//			{
//				is = new FileInputStream(file);
//				b = new byte[is.available()];
//				is.read(b);
//				is.close();
//				this.setCode(new String(file.substring(file.lastIndexOf("\\")).getBytes("GBK"), "ISO-8859-1"));
//			} catch (Exception e)
//			{
//				e.printStackTrace();
//			}
//			
//			return new ByteArrayInputStream(b);
//		}
		//发货明细导出excel
		public InputStream getExportExcelShipDetail() throws UnsupportedEncodingException
		{			
			String title = "药盒发货记录";
			if(null!=jsonString&&!"".equals(jsonString))
			{
				JSONObject jasonObject = JSONObject.fromObject(jsonString);
				conditions = (Map) jasonObject;
				
//				title = "药盒发货记录（" + conditions.get("startDate") + "  --  " + conditions.get("endDate") + "）";
			}
			else
				conditions = new HashMap<String, String>();
			
			List<Object[]> data_list = cassetteService.getexportExcelShipDetail(conditions);
			
			String[] header = new String[] {"订单号", "发货/返回时间", "发货/返回状态", "药盒数量", "药盒颜色"};
			int[] type = new int[] {ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING};
			
			ExcelUtil eu = new ExcelUtil();
			eu.fillSheetWithDataList(id, 0, 0, title, header, type, data_list);
			String file = eu.exportToExcelFile(id);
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
		//选择医院名称超额提醒
		public String getHospCasAmountOutNumber() {
			try
			{
				//判断
				int isOutNumber = cassetteService.getHospCasLimit(jsonString);
				if (isOutNumber == 1){
					setJsonString("{success:true,msg:'该医院药盒数量已超过警戒值！'}");
				}else if(isOutNumber == 2){
					setJsonString("{success:true,msg:'该医院药盒数量已达上限！'}");					
				}else{
					setJsonString("{success:true,msg:''}");
				}
			} catch (Exception e)
			{
				e.printStackTrace();
				setJsonString("{failure:true}");
			}
			return SUCCESS;
		}		
}