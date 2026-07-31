/***
 * 	药盒调试部Action
 */
package action;

import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.InputStream;
import java.io.UnsupportedEncodingException;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.xssf.usermodel.XSSFRow;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;

import cassette.YhPartVoucherDetail;

import com.opensymphony.xwork2.ActionSupport;

import net.sf.json.JSONObject;

import service.MedicineService;
import util.ExcelUtil;
import util.JacksonUtil;
import util.PageBean;

import dao.CommonDao;

import medicine.YhDruginfo;
import medicine.YhHospAtfCasInfo;
import medicine.YhManufacture;
import medicine.YhPartType;
import medicine.YhPartinfo;


public class MedicineAction extends ActionSupport {
	private static final long serialVersionUID = 1L;
	private String jsonString;
	private int limit;
	private int start;
	private MedicineService medicineService;
	private CommonDao commonDao;
	private String yp_name;
	private String yp_spec;
	private String yp_manufacture;
	
	/**
	 * 药盒零件Action
	 */
	//获取药盒零件
	private List<YhPartinfo>	yhpList;
	private YhPartinfo			yhp;
	@SuppressWarnings("unchecked")
	public String getYhPartInfo(){
		PageBean bean = medicineService.getYhPartInfo(limit,start);
		String json = JacksonUtil.getJsonFromEntity(bean, null);
		this.setJsonString(json);
		return SUCCESS;
	}
	
	//保存药盒零件
	public String saveYhPartInfo(){
		yhp = (YhPartinfo) JacksonUtil.getEntityFromJson(jsonString, YhPartinfo.class, "yyyy-MM-dd hh:mm:ss");
		try 
		{
//			yhp.setPart_code(commonDao.getNewDateId("max_part_code"));
			medicineService.saveYhPartInfo(yhp);
			setJsonString("{success:true}");
		} catch (Exception e)
		{
			setJsonString("{failure:true}");
		}
		return SUCCESS;
	}
	
	//修改药盒零件
	public String updateYhPartInfo(){
		yhp = (YhPartinfo) JacksonUtil.getEntityFromJson(jsonString, YhPartinfo.class, "yyyy-MM-dd hh:mm:ss");
		try 
		{
			medicineService.updateYhPartInfo(yhp);
			setJsonString("{success:true}");
		} catch (Exception e)
		{
			setJsonString("{failure:true}");
		}
		return SUCCESS;
	}
	
	//删除 药盒零件
	public String delYhPartInfo(){
		yhp = (YhPartinfo) JacksonUtil.getEntityFromJson(jsonString, YhPartinfo.class, "yyyy-MM-dd hh:mm:ss");
		try 
		{
			medicineService.delYhPartInfo(yhp);
			setJsonString("{success:true}");
		} catch (Exception e)
		{
			setJsonString("{failure:true}");
		}
		return SUCCESS;
	}
	
	
	/**
	 * 药盒零件END
	 */
	
	
	/**
	 * 药品信息Action
	 */
	//获取药品信息
	private String yhDrugLogEmpname;
	private List<YhDruginfo>	yhdList;
	private YhDruginfo			yhd;
	private String code;
	@SuppressWarnings("unchecked")
	public String getYhDrugInfo(){
//		System.out.println("乱码"+yp_name);
		Map<String, Object> map = new HashMap<String, Object>();
		if (null != jsonString && !"".equals(jsonString)) {
			// 将前台传过来的字符串参数放进map里面
			JSONObject jasonObject = JSONObject.fromObject(jsonString);
			map = (Map) jasonObject;
		}
		PageBean bean = medicineService.getYhDrugInfo(limit,start,map);
		String json = JacksonUtil.getJsonFromEntity(bean, null);
		this.setJsonString(json);
		return SUCCESS;
	}
	
	//保存药品信息
	public String saveYhDrugInfo(){
		yhd = (YhDruginfo) JacksonUtil.getEntityFromJson(jsonString, YhDruginfo.class, "yyyy-MM-dd hh:mm:ss");
		try 
		{
//			int phcode = Integer.parseInt(yhd.getPharm_code())-90000;
			int phcode = commonDao.getNewId("max_drug_code");
			yhd.setDrug_code(phcode + "");
//			yhd.setPharm_code((commonDao.getNewId("max_drug_code")+90000)+"");
			medicineService.saveYhDrugInfo(yhd,yhDrugLogEmpname);
			setJsonString("{success:true}");
			
//			this.yhLog(yhd.getDrug_code(), yhDrugLogEmpname,"0");
			this.medicineService.yhLog(yhd.getDrug_code(), yhDrugLogEmpname, "0");
		} catch (Exception e)
		{
			setJsonString("{failure:true}");
		}
		return SUCCESS;
	}
	
	//修改药品信息
	public String updateYhDrugInfo(){
		yhd = (YhDruginfo) JacksonUtil.getEntityFromJson(jsonString, YhDruginfo.class, "yyyy-MM-dd hh:mm:ss");
		try 
		{
			medicineService.updateYhDrugInfo(yhd,yhDrugLogEmpname);
			setJsonString("{success:true}");
		} catch (Exception e)
		{
			setJsonString("{failure:true}");
		}
		return SUCCESS;
	}
	
	//删除药品信息
	public String delYhDrugInfo(){
		yhd = (YhDruginfo) JacksonUtil.getEntityFromJson(jsonString, YhDruginfo.class, "yyyy-MM-dd hh:mm:ss");
		try 
		{
			medicineService.delYhDrugInfo(yhd,yhDrugLogEmpname);
			setJsonString("{success:true}");
		} catch (Exception e)
		{
			setJsonString("{failure:true}");
		}
		return SUCCESS;
	}
	//查询药品ID
	public String queryYhPartTypeId() {
		String id = commonDao.getNewId("max_drug_code")+"";
		setJsonString("{\"id\": \"" + id + "\"}");
		return SUCCESS;
	}
	
	/**
	 * 药盒零件END
	 */

	/**
	 * 零件类型字典Action
	 */
	//获取零件类型字典
	
	private List<YhPartType> yhptlist;
	private YhPartType	yhpt;
	@SuppressWarnings("unchecked")
	public String getYhPartType() {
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
		PageBean bean = medicineService.getYhPartType(limit,start,map);
		String json = JacksonUtil.getJsonFromEntity(bean, null);
		this.setJsonString(json);
		return SUCCESS;
	}
	
	//保存零件类型字典
	public String saveYhPartType(){
		yhpt = (YhPartType) JacksonUtil.getEntityFromJson(jsonString, YhPartType.class, "yyyy-MM-dd hh:mm:ss");
		try 
		{
			medicineService.saveYhPartType(yhpt);
			setJsonString("{success:true}");
		} catch (Exception e)
		{
			setJsonString("{failure:true}");
		}
		return SUCCESS;
	}
	
	//修改零件类型字典
	public String updateYhPartType(){
		yhpt = (YhPartType) JacksonUtil.getEntityFromJson(jsonString, YhPartType.class, "yyyy-MM-dd hh:mm:ss");
		try 
		{
			medicineService.updateYhPartType(yhpt);
			setJsonString("{success:true}");
		} catch (Exception e)
		{
			setJsonString("{failure:true}");
		}
		return SUCCESS;
	}
	
	//删除零件类型字典
	public String delYhPartType(){
		yhpt = (YhPartType) JacksonUtil.getEntityFromJson(jsonString, YhPartType.class, "yyyy-MM-dd hh:mm:ss");
		try 
		{
			medicineService.delYhPartType(yhpt);
			setJsonString("{success:true}");
		} catch (Exception e)
		{
			setJsonString("{failure:true}");
		}
		return SUCCESS;
	}
	/**
	 * 零件类型字典END
	 */
	/**
	 * 药品厂家字典Action
	 */
	private List<YhManufacture> yhmflist;
	private YhManufacture yhmf;
	//获取药品厂家字典
	@SuppressWarnings("unchecked")
	public String getYhManufacture(){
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
		PageBean bean = medicineService.getYhManufacture(limit,start,map);
		String json = JacksonUtil.getJsonFromEntity(bean, null);
		this.setJsonString(json);
		return SUCCESS;
	}
	//保存药品厂家字典
	public String saveYhManufacture(){
		yhmf = (YhManufacture) JacksonUtil.getEntityFromJson(jsonString, YhManufacture.class, "yyyy-MM-dd hh:mm:ss");
		try {
			yhmf.setCode(commonDao.getNewId("max_manufacture_code")+" ");
			medicineService.saveYhManufacture(yhmf);
			setJsonString("{success:true}");
		} catch (Exception e) {
			setJsonString("{failure:true}");
		}
		return SUCCESS;
	}
	//修改药品厂家字典
	public String updateYhManufacture(){
		yhmf = (YhManufacture) JacksonUtil.getEntityFromJson(jsonString, YhManufacture.class, "yyyy-MM-dd hh:mm:ss");
		try {
			medicineService.updateYhManufacture(yhmf);
			setJsonString("{success:true}");
		} catch (Exception e) {
			setJsonString("{failure:true}");
		}
		return SUCCESS;
	}
	
	//删除药品厂家字典
	public String delYhManufacture(){
		yhmf = (YhManufacture) JacksonUtil.getEntityFromJson(jsonString, YhManufacture.class, "yyyy-MM-dd hh:mm:ss");
		try {
			medicineService.delYhManufacture(yhmf);
			setJsonString("{success:true}");
		} catch (Exception e) {
			setJsonString("{failure:true}");
		}
		return SUCCESS;
	}
	/**
	 * 药品厂家字典End
	 */
	
	
	/**
	 * 药盒医疗机构详细信息字典Action
	 */
	private List<YhHospAtfCasInfo> yhafList;
	private YhHospAtfCasInfo yhaf;
	//获取药盒医疗机构详细信息
	@SuppressWarnings("unchecked")
	public String getYhHospAtfCasInfo() {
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
		PageBean bean = medicineService.getYhHospAtfCasInfo(limit,start,map);
		String json = JacksonUtil.getJsonFromEntity(bean, null);
		this.setJsonString(json);
		return SUCCESS;
	}
	
	//保存药盒医疗机构详细信息
	public String saveYhHospAtfCasInfo() {
		yhaf = (YhHospAtfCasInfo) JacksonUtil.getEntityFromJson(jsonString, YhHospAtfCasInfo.class, "yyyy-MM-dd hh:mm:ss");
		try
		{
			medicineService.saveYhHospAtfCasInfo(yhaf);
			setJsonString("{success:true}");
		} catch (Exception e) 
		{
			setJsonString("{failure:true}");
		}
		return SUCCESS;
	}
	
	//修改药盒医疗机构详细信息
	public String updateYhHospAtfCasInfo() {
		yhaf = (YhHospAtfCasInfo) JacksonUtil.getEntityFromJson(jsonString, YhHospAtfCasInfo.class, "yyyy-MM-dd hh:mm:ss");
		try {
			medicineService.updateYhHospAtfCasInfo(yhaf);
			setJsonString("{success:true}");
		} catch (Exception e) {
			setJsonString("{failure:true}");
		}
		return SUCCESS;
	}
	
	//删除药盒医疗机构详细信息
	public String delYhHospAtfCasInfo() {
		yhaf = (YhHospAtfCasInfo) JacksonUtil.getEntityFromJson(jsonString, YhHospAtfCasInfo.class, "yyyy-MM-dd hh:mm:ss");
		try {
			medicineService.delYhHospAtfCasInfo(yhaf);
			setJsonString("{success:true}");
		} catch (Exception e) {
			setJsonString("{failure:true}");
		}
		return SUCCESS;
	}
	
	//查询药盒医疗机构列表
	@SuppressWarnings("unchecked")
	public String queryYhHospital() {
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
		PageBean bean = medicineService.queryYhHospital(limit,start,map);
		String json = JacksonUtil.getJsonFromEntity(bean, null);
		this.setJsonString(json);
		return SUCCESS;
	}
	
	
	//获取药品信息日志列表
	@SuppressWarnings("unchecked")
	public String getYhDrugInfoLog() {
		PageBean bean = medicineService.getYhDrugInfoLog(limit,start);
		String json = JacksonUtil.getJsonFromEntity(bean, null);
		this.setJsonString(json);
		return SUCCESS;
	}
	
	private String drug_code;
	private String log_empname;
	private String log_type;
	//执行药盒存储过程日志 
	public void yhLog() {
		medicineService.yhLog(drug_code,log_empname,log_type);
	}
	/**
	 * 药盒医疗机构详细信息字典 END
	 */
	
	
	public String getJsonString() {
		return jsonString;
	}
	public void setJsonString(String jsonString) {
		this.jsonString = jsonString;
	}
	public int getLimit() {
		return limit;
	}
	public void setLimit(int limit) {
		this.limit = limit;
	}
	public int getStart() {
		return start;
	}
	public void setStart(int start) {
		this.start = start;
	}
	public MedicineService getMedicineService() {
		return medicineService;
	}
	public void setMedicineService(MedicineService medicineService) {
		this.medicineService = medicineService;
	}
	public CommonDao getCommonDao() {
		return commonDao;
	}
	public void setCommonDao(CommonDao commonDao) {
		this.commonDao = commonDao;
	}
	public List<YhPartinfo> getYhpList() {
		return yhpList;
	}
	public void setYhpList(List<YhPartinfo> yhpList) {
		this.yhpList = yhpList;
	}
	public YhPartinfo getYhp() {
		return yhp;
	}
	public void setYhp(YhPartinfo yhp) {
		this.yhp = yhp;
	}

	public List<YhDruginfo> getYhdList() {
		return yhdList;
	}

	public void setYhdList(List<YhDruginfo> yhdList) {
		this.yhdList = yhdList;
	}

	public YhDruginfo getYhd() {
		return yhd;
	}

	public void setYhd(YhDruginfo yhd) {
		this.yhd = yhd;
	}

	public String getYp_name() {
		return yp_name;
	}

	public void setYp_name(String ypName) {
		yp_name = ypName;
	}

	public String getYp_spec() {
		return yp_spec;
	}

	public void setYp_spec(String ypSpec) {
		yp_spec = ypSpec;
	}

	public String getYp_manufacture() {
		return yp_manufacture;
	}

	public void setYp_manufacture(String ypManufacture) {
		yp_manufacture = ypManufacture;
	}

	public List<YhPartType> getYhptlist() {
		return yhptlist;
	}

	public void setYhptlist(List<YhPartType> yhptlist) {
		this.yhptlist = yhptlist;
	}

	public YhPartType getYhpt() {
		return yhpt;
	}

	public void setYhpt(YhPartType yhpt) {
		this.yhpt = yhpt;
	}

	public List<YhManufacture> getYhmflist() {
		return yhmflist;
	}

	public void setYhmflist(List<YhManufacture> yhmflist) {
		this.yhmflist = yhmflist;
	}

	public YhManufacture getYhmf() {
		return yhmf;
	}

	public void setYhmf(YhManufacture yhmf) {
		this.yhmf = yhmf;
	}


	public YhHospAtfCasInfo getYhaf() {
		return yhaf;
	}

	public void setYhaf(YhHospAtfCasInfo yhaf) {
		this.yhaf = yhaf;
	}

	public List<YhHospAtfCasInfo> getYhafList() {
		return yhafList;
	}

	public void setYhafList(List<YhHospAtfCasInfo> yhafList) {
		this.yhafList = yhafList;
	}

	public String getYhDrugLogEmpname() {
		return yhDrugLogEmpname;
	}

	public void setYhDrugLogEmpname(String yhDrugLogEmpname) {
		this.yhDrugLogEmpname = yhDrugLogEmpname;
	}

	public String getCode()
	{
		return code;
	}

	public void setCode(String code)
	{
		this.code = code;
	}
	public File getExcel()
	{
		return excel;
	}
	public void setExcel(File excel)
	{
		this.excel = excel;
	}

	//Bridge begin
	private String id;
	private Map<String, String> conditions;
	
	//导出药品信息
	@SuppressWarnings("unchecked")
	public InputStream getOutputExcelDrugInfo() throws UnsupportedEncodingException
	{			
		String title = "药品信息表";
		if(null!=jsonString&&!"".equals(jsonString))
		{
			JSONObject jasonObject = JSONObject.fromObject(jsonString);
			conditions = (Map) jasonObject;
		}
		else
			conditions = new HashMap<String, String>();
		
		List<Object[]> data_list = medicineService.getOutputExcelDrugInfo(conditions);
		
		String[] header = new String[] {"更新日期","医院名称", "药品编号", "药品商品名", "药品通用名","药品规格", "药品厂家", "高低杯", "羽根", "杯号", "下出口", "挡片","挡片高度","十转电机", "药品类型","药品形状","药品长度","药品宽度","药品厚度","备注"};
		int[] type = new int[] {ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.NUMERIC, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING, ExcelUtil.STRING,ExcelUtil.STRING,ExcelUtil.STRING};
		
		ExcelUtil eu = new ExcelUtil();
		
		for(int i=0;i<10;i++)
		{
			eu.fillSheetWithDataList(id, (0+i)*102, 0, title, header, type, data_list);
		}
		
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
	
	//作废药品信息
	public String cancelYhDrugInfo(){
		if(null!=jsonString&&!"".equals(jsonString))
		{
			JSONObject jasonObject = JSONObject.fromObject(jsonString);
			conditions = (Map) jasonObject;
		}
		else
			conditions = new HashMap<String, String>();
		try 
		{
			medicineService.cancelYhDrugInfo(conditions);
			setJsonString("{success:true}");
		} catch (Exception e)
		{
			setJsonString("{failure:true}");
		}
		return SUCCESS;
	}
	//得到全部药品信息
	@SuppressWarnings("unchecked")
	public String getYhDrugInfoAll(){
//		System.out.println("乱码"+yp_name);
		Map<String, Object> map = new HashMap<String, Object>();
		if (null != jsonString && !"".equals(jsonString)) {
			// 将前台传过来的字符串参数放进map里面
			JSONObject jasonObject = JSONObject.fromObject(jsonString);
			map = (Map) jasonObject;
		}
		PageBean bean = medicineService.getYhDrugInfoAll(limit,start,map);
		String json = JacksonUtil.getJsonFromEntity(bean, null);
		this.setJsonString(json);
		return SUCCESS;
	}
	public String getId() {
		return id;
	}

	public void setId(String id) {
		this.id = id;
	}
	private File excel;

	//导入EXCEL
	public String saveDrugExcel(){
		
		if(this.excel != null){
			try{
			InputStream in = new FileInputStream(excel);
			XSSFWorkbook workbook=new XSSFWorkbook(in);
			workbook.getNumberOfSheets();
			Sheet oFirstSheet = workbook.getSheetAt(0);
			int rows = oFirstSheet.getLastRowNum()+1;
			YhDruginfo yhdExcel = null;
			XSSFRow hrw=null;
			boolean isSuccess = true;
			if (isSuccess){
				for (int i = 1; i < rows; i++) { 
					hrw = (XSSFRow) oFirstSheet.getRow(i);
//					yhpvd = new YhPartVoucherDetail();
//					yhpvd.setPart_voucher_id(newId);
//					yhpvd.setItem_id(commonDao.getMaxSubId("item_id", "dbo.yh_part_voucher_detail","part_voucher_id",newId+""));
//					yhpvd.setPart_code(hrw.getCell(1).toString().trim());
//					yhpvd.setPart_spec(hrw.getCell(2).toString().trim());
//					yhpvd.setPart_desc(hrw.getCell(4).toString().trim());
//					yhpvd.setPart_qty(Integer.parseInt(hrw.getCell(3).toString().trim().substring(0,hrw.getCell(3).toString().trim().indexOf("."))));
//					cassetteService.saveYhPartVoucherDetailIn(yhpvd);
					yhdExcel = new YhDruginfo();
					yhdExcel.setDrug_code(String.valueOf(commonDao.getNewId("max_drug_code")));
					yhdExcel.setDrug_name(hrw.getCell(0).toString().trim());
					yhdExcel.setDrug_type(hrw.getCell(1).toString().trim());
					yhdExcel.setShape_pattern(hrw.getCell(2).toString().trim());
					yhdExcel.setDrug_length(Double.parseDouble(hrw.getCell(3).toString().trim()));
					yhdExcel.setDrug_depth(Double.parseDouble(hrw.getCell(4).toString().trim()));
					yhdExcel.setDrug_width(Double.parseDouble(hrw.getCell(5).toString().trim()));
					yhdExcel.setCup(hrw.getCell(6).toString().trim());
					yhdExcel.setVane(hrw.getCell(7).toString().trim());
					yhdExcel.setSlidingholder((int) Double.parseDouble(hrw.getCell(8).toString().trim()));
					yhdExcel.setTip((int) Double.parseDouble(hrw.getCell(9).toString().trim()));
					yhdExcel.setPartition_plate(hrw.getCell(10).toString().trim());
					yhdExcel.setPpheight(Double.parseDouble(hrw.getCell(11).toString().trim()));
					yhdExcel.setRpm(hrw.getCell(12).toString().trim());
					yhdExcel.setOpen_flag("1");
					medicineService.saveYhDrugInfo(yhdExcel, "00071");
				}
				setJsonString("{success:true}");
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
	
	// Bridge end
	
	
}