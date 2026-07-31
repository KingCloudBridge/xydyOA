package action;

import java.io.File;
import java.sql.SQLException;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;

import net.sf.json.JSONArray;
import net.sf.json.JSONObject;

import org.apache.commons.io.FileUtils;
import org.apache.commons.logging.Log;
import org.apache.commons.logging.LogFactory;

import com.opensymphony.xwork2.ActionSupport;
import dao.CommonDao;
import dao.ProductDao;
import product.CPBom;
import product.CPDeviceOrder;
import product.CPDeviceOrderDetail;
import product.CPPart;
import product.CPPartSupplier;
import product.CPPurchaseApply;
import product.CPPurchaseApplyDetail;
import product.CPStockVoucher;
import product.CPStockVoucherDetail;
import product.CPSupplier;
import util.JacksonUtil;
import util.PageBean;

import org.apache.poi.ss.usermodel.Cell;
import org.apache.poi.ss.usermodel.DateUtil;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Workbook;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.apache.struts2.ServletActionContext;
import org.hibernate.SQLQuery;

import java.io.FileInputStream;
import java.io.InputStream;
import java.util.ArrayList;
import java.util.List;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

public class ProductAction extends ActionSupport
{
	private static final long			serialVersionUID	= 1L;
	private static final Log   log	= LogFactory.getLog(ProductAction.class);
	
	private String						codes;
	private int							limit;
	private int							start;
	private String						jsonString			= "";

	private ProductDao					productDao;
	private CommonDao					commonDao;
	private CPPart						cppart;
	private CPBom						cpBom;
	private CPSupplier				    cpsupplier;
	// 新增：零件-供应商关联实体
	private CPPartSupplier cppartSupplier;
	// 前端传参：零件过滤ID
	private Integer partId;
	private Integer psId;

	
	
	// 成员变量（和Struts文件上传绑定）
	private File importFile;
	private String importFileFileName;
	private String importFileContentType;
	
	// ========== 采购申请模块实体 ==========
	private CPPurchaseApply cpPurchaseApply;
	private CPPurchaseApplyDetail cpPurchaseApplyDetail;
	// 前端传参
	private String operType;
	private String mainJson;
	private String detailJson;
	private String ids;
	private Integer apply_id;
	private String approve_emp_code;
	private Integer voucher_id;
	
	// ========== 设备整机出库单模块 ==========
	private CPDeviceOrder cpDeviceOrder;
	private CPDeviceOrderDetail cpDeviceOrderDetail;
	
    // 附件上传
    private File attachment;
    private String attachmentFileName;
    private String attachmentContentType;

	// ==================== 保存 / 修改 零件 ====================
	public String saveCPPart() {
		try {
			cppart = (CPPart) JacksonUtil.getEntityFromJson(jsonString, CPPart.class, "yyyy-MM-dd hh:mm:ss");
			productDao.saveOrUpdateCPPart(cppart);
			this.setJsonString("{success:true}");
		} catch (Exception e) {
			log.error("保存零件失败", e);
			this.setJsonString("{success:false}");
		}
		return SUCCESS;
	}

	// ==================== 删除零件 ====================
	public String delCPPart() {
		try {
			productDao.delCPPartById(cppart.getPart_id());
			this.setJsonString("{success:true}");
		} catch (Exception e) {
			log.error("删除零件失败", e);
			this.setJsonString("{success:false}");
		}
		return SUCCESS;
	}
	
	@SuppressWarnings("unchecked")
	public String getCPPartList(){
	    Map<String, String> map = new HashMap<String, String>();
	    if (null != jsonString && !"".equals(jsonString)) {
	        JSONObject jasonObject = JSONObject.fromObject(jsonString);
	        map = (Map) jasonObject;
	    }
	    PageBean bean = productDao.getCPPartList(limit, start, map);
	    String json = JacksonUtil.getJsonFromEntity(bean, null);
	    this.setJsonString(json);
	    return SUCCESS;
	}
	
	// ==================== BOM 列表 ====================
	@SuppressWarnings("unchecked")
	public String getCPBomList(){
		Map<String, String> map = new HashMap<String, String>();
		if (null != jsonString && !"".equals(jsonString)) {
			JSONObject jasonObject = JSONObject.fromObject(jsonString);
			map = (Map) jasonObject;
		}
		PageBean bean=productDao.getCPBomList(limit, start,map);
		String json = JacksonUtil.getJsonFromEntity(bean, null);
		this.setJsonString(json);
		return SUCCESS;
	}

	// ==================== 保存 / 修改 BOM（和零件格式完全一样） ====================
	public String saveCPBom(){
		try {
			cpBom = (CPBom)JacksonUtil.getEntityFromJson(jsonString,CPBom.class,null);
			productDao.saveOrUpdateCPBom(cpBom);
			this.setJsonString("{\"success\":true}");
		}catch(Exception e){
			log.error("保存BOM异常",e);
			this.setJsonString("{\"success\":false}");
		}
		return SUCCESS;
	}

	// ==================== 删除 BOM（和零件格式完全一样） ====================
	public String delCPBom(){
	    try {
	        // 完全和 delCPPart 格式一样！直接用 cpBom 对象
	        productDao.delCPBomById(cpBom.getBom_id());
	        this.setJsonString("{\"success\":true}");
	    }catch(Exception e){
	        log.error("删除BOM异常",e);
	        this.setJsonString("{\"success\":false}");
	    }
	    return SUCCESS;
	}
	
	
	// 导入BOM
	public String importCPBom() {
	    InputStream is = null;
	    try {
	        if (importFile == null) {
	            this.setJsonString("{\"success\":false,\"msg\":\"请选择文件\"}");
	            return SUCCESS;
	        }

	        is = new FileInputStream(importFile);
	        Workbook workbook = new XSSFWorkbook(is);
	        Sheet sheet = workbook.getSheetAt(0);
	        List<CPBom> bomList = new ArrayList<CPBom>();

	        for (int i = 1; i <= sheet.getLastRowNum(); i++) {
	            Row row = sheet.getRow(i);
	            if (row == null) continue;
	            
	            // 读取关键列（比如零件图号），为空则跳过
	            String partCode = getCellValue(row.getCell(6)).trim();
	            if (partCode.isEmpty()) {
	                // 图号为空，判定为无效行，跳过
	                continue;
	            }
	            
	            CPBom bom = new CPBom();
	            bom.setProduct_code("ITB-4");
	            bom.setProduct_name(getCellValue(row.getCell(1)));
	            bom.setPart_id(0);
	            bom.setPart_code(getCellValue(row.getCell(6)));
	            bom.setPart_name(getCellValue(row.getCell(3)));
	            bom.setPart_spec(getCellValue(row.getCell(5)));
//	            bom.setNeed_qty(Double.parseDouble(getCellValue(row.getCell(7))));
	         // 读取配件所需数量（H列，索引7）
	            String qtyStr = getCellValue(row.getCell(7));
	            double qty = 0;
	            try {
	                if (qtyStr != null && !qtyStr.trim().isEmpty()) {
	                    qty = Double.parseDouble(qtyStr.trim());
	                }
	            } catch (NumberFormatException e) {
	                // 如果单元格不是数字，默认给0
	                qty = 0;
	            }
	            bom.setNeed_qty(qty);
	            bom.setBom_version("V1.0");
	            bom.setCreate_time(new Date());
	            bom.setRemark("");

	            bomList.add(bom);
	        }

	        // 批量保存
	        for (CPBom bom : bomList) {
	            productDao.saveOrUpdateCPBom(bom);
	        }

	        this.setJsonString("{\"success\":true}");
	    } catch (Exception e) {
	        log.error("导入BOM异常", e);
	        this.setJsonString("{\"success\":false,\"msg\":\"导入失败：" + e.getMessage() + "\"}");
	    } finally {
	        if (is != null) {
	            try {
	                is.close();
	            } catch (Exception e) {
	                log.error("关闭输入流失败", e);
	            }
	        }
	    }
	    return SUCCESS;
	}
	
	
	// 辅助方法：读取单元格内容
	private String getCellValue(Cell cell) {
	    if (cell == null) {
	        return "";
	    }
	    switch (cell.getCellType()) {
	        case Cell.CELL_TYPE_STRING:
	            // 字符串类型，直接trim，去掉前后空格
	            return cell.getStringCellValue().trim();
	
	        case Cell.CELL_TYPE_NUMERIC:
	            if (DateUtil.isCellDateFormatted(cell)) {
	                // 日期类型，返回格式化字符串
	                return cell.getDateCellValue().toString();
	            } else {
	                // 数字类型，返回原始字符串，避免转成1.0
	                return String.valueOf(cell.getNumericCellValue());
	            }
	
	        case Cell.CELL_TYPE_BOOLEAN:
	            // 布尔类型，返回字符串
	            return String.valueOf(cell.getBooleanCellValue());
	
	        case Cell.CELL_TYPE_BLANK:
	            // 空单元格，返回空字符串
	            return "";
	
	        default:
	            // 其他类型（公式、错误等），返回空字符串
	            return "";
	    }
	}
	
	// ==================== 供应商列表查询 ====================
	@SuppressWarnings("unchecked")
	public String getCPSupplierList(){
	    Map<String, String> map = new HashMap<String, String>();
	    if (null != jsonString && !"".equals(jsonString)) {
	        JSONObject jasonObject = JSONObject.fromObject(jsonString);
	        map = (Map) jasonObject;
	    }
	    PageBean bean = productDao.getCPSupplierList(limit, start, map);
	    String json = JacksonUtil.getJsonFromEntity(bean, "yyyy-MM-dd HH:mm:ss");
	    this.setJsonString(json);
	    return SUCCESS;
	}

	// ==================== 保存/修改 供应商 ====================
	public String saveCPSupplier(){
	    try {
	        cpsupplier = (CPSupplier) JacksonUtil.getEntityFromJson(jsonString, CPSupplier.class, "yyyy-MM-dd hh:mm:ss");
	        productDao.saveOrUpdateCPSupplier(cpsupplier);
	        this.setJsonString("{success:true}");
	    } catch (Exception e) {
	        log.error("保存供应商失败", e);
	        this.setJsonString("{success:false}");
	    }
	    return SUCCESS;
	}

	// ==================== 删除 供应商 ====================
	public String delCPSupplier() {
	    try {
	        productDao.delCPSupplierById(cpsupplier.getSupplier_id());
	        this.setJsonString("{success:true}");
	    } catch (Exception e) {
	        log.error("删除供应商失败", e);
	        this.setJsonString("{success:false}");
	    }
	    return SUCCESS;
	}
	// ==================== 零件-供应商关联列表查询（详情弹窗专用） ====================
	@SuppressWarnings("unchecked")
	public String getCPPartSupplierList(){
	    Map<String, String> map = new HashMap<String, String>();
	    // 把前端传来的partId放入查询条件map
	    if(partId != null){
	        map.put("partId", partId.toString());
	    }
	    // 调用Dao分页查询
	    PageBean bean = productDao.getCPPartSupplierList(limit, start, map);
	    // 日期格式化和供应商列表保持一致
	    String json = JacksonUtil.getJsonFromEntity(bean, "yyyy-MM-dd HH:mm:ss");
	    this.setJsonString(json);
	    return SUCCESS;
	}
	
	public String saveCPPartSupplier() {
	    try {
	        cppartSupplier = (CPPartSupplier) JacksonUtil.getEntityFromJson(jsonString, CPPartSupplier.class, "yyyy-MM-dd hh:mm:ss");
	        cppartSupplier.setCreate_time(new Date());
	        productDao.saveOrUpdateCPPartSupplier(cppartSupplier);
	        this.setJsonString("{success:true}");
	    } catch (Exception e) {
	        log.error("保存供应商关联异常", e);
	        this.setJsonString("{success:false}");
	    }
	    return SUCCESS;
	}
	
	public String delCPPartSupplier() {
	    try {
	        productDao.delCPPartSupplierById(psId);
	        this.setJsonString("{success:true}");
	    } catch (Exception e) {
	        log.error("删除供应商关联异常", e);
	        this.setJsonString("{success:false}");
	    }
	    return SUCCESS;
	}
	
	// ==================== 采购申请主表分页列表 ====================
	@SuppressWarnings("unchecked")
	public String getCPPurchaseApplyList(){
	    Map<String, String> map = new HashMap<String, String>();
	    if (null != jsonString && !"".equals(jsonString)) {
	        JSONObject jasonObject = JSONObject.fromObject(jsonString);
	        map = (Map) jasonObject;
	    }
	    PageBean bean = productDao.getCPPurchaseApplyList(limit, start, map);
	    String json = JacksonUtil.getJsonFromEntity(bean, null);
	    this.setJsonString(json);
	    return SUCCESS;
	}

	// ==================== 根据apply_id 查询采购明细列表 ====================
	public String getCPPurchaseApplyDetailList(){
	    List<CPPurchaseApplyDetail> detailList = productDao.getCPPurchaseApplyDetailByApplyId(apply_id);
	    String json = JacksonUtil.getJsonFromEntity(detailList, null);
	    this.setJsonString(json);
	    return SUCCESS;
	}

	// ==================== 保存/修改采购申请（主表+明细） ====================
	public String saveCPPurchaseApply() {
	    try {
	        HttpServletRequest req = ServletActionContext.getRequest();
	        // 参数兜底，防止multipart场景普通参数注入失效
	        if(mainJson == null){
	            mainJson = req.getParameter("mainJson");
	            log.info("【兜底读取mainJson】"+mainJson);
	        }
	        if(detailJson == null){
	            detailJson = req.getParameter("detailJson");
	        }
	        if(operType == null){
	            operType = req.getParameter("operType");
	        }

	        // 判空保护
	        if (mainJson == null || mainJson.trim().isEmpty()) {
	            this.setJsonString("{\"success\":false,\"msg\":\"主表单数据不能为空\"}");
	            return SUCCESS;
	        }
	        if (detailJson == null || detailJson.trim().isEmpty()) {
	            this.setJsonString("{\"success\":false,\"msg\":\"明细数据不能为空\"}");
	            return SUCCESS;
	        }

	        // 1、解析主表实体
	        CPPurchaseApply main = (CPPurchaseApply) JacksonUtil.getEntityFromJson(mainJson, CPPurchaseApply.class, null);

	        // 自动填充创建/更新时间
	        Date now = new Date();
	        if ("add".equalsIgnoreCase(operType)) {
	            main.setCreate_time(now);
	            // 生成申请单号
	            String applyNo = productDao.generatePurchaseApplyNo();
	            main.setApply_no(applyNo);
	            // 新增时状态默认为待审批（0）
	            if (main.getApply_status() == null) {
	                main.setApply_status(0);
	            }
	        }
	        main.setUpdate_time(now);

	        // 处理附件上传（修复中文文件名）
	        if (attachment != null && attachmentFileName != null && !attachmentFileName.isEmpty()) {
	            String realFileName;
	            try{
	                realFileName = new String(attachmentFileName.getBytes("ISO-8859-1"),"UTF-8");
	            }catch (Exception e){
	                realFileName = attachmentFileName;
	            }
	            String applyNo = main.getApply_no();
	            String uploadPath = "/upload/product/" + applyNo + "/";
	            String realPath = ServletActionContext.getServletContext().getRealPath(uploadPath);
	            File saveDir = new File(realPath);
	            if (!saveDir.exists()) {
	                saveDir.mkdirs();
	            }
	            String suffix = "";
	            if(realFileName.lastIndexOf(".") > 0){
	                suffix = realFileName.substring(realFileName.lastIndexOf("."));
	            }
	            String fileName = System.currentTimeMillis() + suffix;
	            File targetFile = new File(saveDir, fileName);
	            FileUtils.copyFile(attachment, targetFile);
	            // 赋值给数据库 attachment_url
	            main.setAttachment_url(uploadPath + fileName);
	        }else{
	            // 编辑时如果没有重新选择文件，保持原值；如果新增无附件，置null
	        }

	        // 空字符串时间转为null，匹配数据库datetime
	        if ("".equals(main.getApprove_time())) {
	            main.setApprove_time(null);
	        }
	        if ("".equals(main.getPay_time())) {
	            main.setPay_time(null);
	        }

	        // 2、解析明细数组
	        JSONArray detailArr = JSONArray.fromObject(detailJson);
	        List<CPPurchaseApplyDetail> detailList = new ArrayList<CPPurchaseApplyDetail>();
	        for (int i = 0; i < detailArr.size(); i++) {
	            JSONObject itemObj = detailArr.getJSONObject(i);
	            // 移除前端多余id字段，防止Jackson未知字段报错
	            if (itemObj.containsKey("id")) {
	                itemObj.remove("id");
	            }
	            if (itemObj.containsKey("apply_id")) {
	                itemObj.remove("apply_id");
	            }
	            CPPurchaseApplyDetail detail = (CPPurchaseApplyDetail) JacksonUtil.getEntityFromJson(itemObj.toString(), CPPurchaseApplyDetail.class, null);
	            detailList.add(detail);
	        }

	        // 3、调用DAO保存
	        productDao.saveOrUpdateCPPurchaseApply(operType, main, detailList);
	        this.setJsonString("{\"success\":true}");
	    } catch (Exception e) {
	        log.error("保存采购申请异常", e);
	        this.setJsonString("{\"success\":false,\"msg\":\"" + e.getMessage() + "\"}");
	    }
	    return SUCCESS;
	}
	// ==================== 删除整张采购主单（主表+明细一起删除） ====================
	public String delCPPurchaseApply() {
	    try {
	        // 支持两种传参方式：单个 apply_id 或 ids 数组
	        List<Integer> idList = new ArrayList<Integer>();
	        
	        // 方式1：单个删除（通过 cpPurchaseApply.apply_id）
	        if (cpPurchaseApply != null && cpPurchaseApply.getApply_id() != null) {
	            idList.add(cpPurchaseApply.getApply_id());
	        }
	        
//	        // 方式2：批量删除（通过 ids 数组）
//	        if (ids != null && !ids.trim().isEmpty()) {
//	            JSONArray idArray = JSONArray.fromObject(ids);
//	            for (int i = 0; i < idArray.size(); i++) {
//	                Integer id = idArray.getInt(i);
//	                if (!idList.contains(id)) {
//	                    idList.add(id);
//	                }
//	            }
//	        }
	        
	        if (idList.isEmpty()) {
	            this.setJsonString("{\"success\":false,\"msg\":\"请选择要删除的数据\"}");
	            return SUCCESS;
	        }
	        
	        // 先删除明细，再删除主表
	        for (Integer applyId : idList) {
	            productDao.delCPPurchaseApplyDetailById(applyId);
	            productDao.delCPPurchaseApplyById(applyId);
	        }
	        
	        this.setJsonString("{\"success\":true,\"msg\":\"删除成功，共删除" + idList.size() + "条记录\"}");
	    } catch (Exception e) {
	        log.error("删除采购申请单异常", e);
	        this.setJsonString("{\"success\":false,\"msg\":\"" + e.getMessage() + "\"}");
	    }
	    return SUCCESS;
	}
	
	// ==================== 删除零件入库单 ====================
	public String delCPStockVoucherIn() {
	    try {
	        JSONObject jsonObject = JSONObject.fromObject(jsonString);
	        Integer voucherId = jsonObject.getInt("voucher_id");
	        
	        if (voucherId == null || voucherId <= 0) {
	            HttpServletResponse response = ServletActionContext.getResponse();
	            response.setContentType("application/json;charset=UTF-8");
	            response.getWriter().write("{\"success\":false,\"msg\":\"请选择要删除的数据\"}");
	            return null;
	        }
	        
	        // 删除明细和主表
//	        productDao.delCPStockVoucherDetailInByVoucherId(voucherId);
//	        productDao.delCPStockVoucherInById(voucherId);
	        
	        HttpServletResponse response = ServletActionContext.getResponse();
	        response.setContentType("application/json;charset=UTF-8");
	        response.getWriter().write("{\"success\":true,\"msg\":\"删除成功\"}");
	        return null;
	    } catch (Exception e) {
	        log.error("删除入库单异常", e);
	        try {
	            HttpServletResponse response = ServletActionContext.getResponse();
	            response.setContentType("application/json;charset=UTF-8");
	            response.getWriter().write("{\"success\":false,\"msg\":\"" + e.getMessage() + "\"}");
	        } catch (Exception ex) {}
	        return null;
	    }
	}
	// ==================== 删除单条采购明细 ====================
	public String delCPPurchaseApplyDetail() {
	    try {
	        productDao.delCPPurchaseApplyDetailById(cpPurchaseApplyDetail.getDetail_id());
	        this.setJsonString("{\"success\":true}");
	    }catch(Exception e){
	        log.error("删除采购明细异常",e);
	        this.setJsonString("{\"success\":false}");
	    }
	    return SUCCESS;
	}
	
	
	@SuppressWarnings("unchecked")
	public String approveCPPurchaseApply(){
        PageBean bean = productDao.approveCPPurchaseApply(apply_id, approve_emp_code);
		String json = JacksonUtil.getJsonFromEntity(bean, null);
		this.setJsonString(json);
		return SUCCESS;
	}
	
	
	@SuppressWarnings("unchecked")
	public String getCPStockVoucherInList(){
	    Map<String, String> map = new HashMap<String, String>();
	    if (null != jsonString && !"".equals(jsonString)) {
	        JSONObject jasonObject = JSONObject.fromObject(jsonString);
	        map = (Map) jasonObject;
	    }
	    // ========== 如果前端没有传 acct_type，默认查询入库（1_开头） ==========
	    if (map.get("acct_type") == null || map.get("acct_type").trim().isEmpty()) {
	        map.put("acct_type", "1%");
	    }	    
	    PageBean bean = productDao.getCPStockVoucherInList(limit, start, map);
	    String json = JacksonUtil.getJsonFromEntity(bean, null);
	    this.setJsonString(json);
	    return SUCCESS;
	}
	
	// ==================== 零件入库明细查询（仅根据 voucher_in_id） ====================
	public String getCPStockVoucherDetailInList(){
	    Map<String, String> map = new HashMap<String, String>();
	    if (null != jsonString && !"".equals(jsonString)) {
	        JSONObject jasonObject = JSONObject.fromObject(jsonString);
	        map = (Map) jasonObject;
	    }
	    // 入参顺序：limit, start, map 和接口完全对应
	    PageBean bean = productDao.getCPStockVoucherDetailInList(limit, start, map);
	    String json = JacksonUtil.getJsonFromEntity(bean, null);
	    this.setJsonString(json);
	    return SUCCESS;
	}
	
	// ==================== 库存台账查询 ====================
	@SuppressWarnings("unchecked")
	public String getCPStockAcctDetailList() {
	    Map<String, String> map = new HashMap<String, String>();
	    if (null != jsonString && !"".equals(jsonString)) {
	        JSONObject jsonObject = JSONObject.fromObject(jsonString);
	        map = (Map) jsonObject;
	    }
	    PageBean bean = productDao.getCPStockAcctDetailList(limit, start, map);
	    String json = JacksonUtil.getJsonFromEntity(bean, null);
	    this.setJsonString(json);
	    return SUCCESS;
	}
	
	// ==================== 零件出入库流水查询 ====================
	@SuppressWarnings("unchecked")
	public String getCPStockAcctFlowList() {
	    Map<String, String> map = new HashMap<String, String>();
	    if (null != jsonString && !"".equals(jsonString)) {
	        JSONObject jsonObject = JSONObject.fromObject(jsonString);
	        map = (Map) jsonObject;
	    }
	    PageBean bean = productDao.getCPStockAcctFlowList(limit, start, map);
	    String json = JacksonUtil.getJsonFromEntity(bean, null);
	    this.setJsonString(json);
	    return SUCCESS;
	}
	
	@SuppressWarnings("unchecked")
	public String confirmCPStockVoucherIn(){
	    try {
	        // ========== 从 jsonString 解析参数 ==========
	        JSONObject jsonObject = JSONObject.fromObject(jsonString);
	        Integer voucherId = jsonObject.getInt("voucher_id");
	        String approveEmpCode = jsonObject.getString("approve_emp_code");	        
	        PageBean bean = productDao.confirmCPStockVoucherIn(voucherId, approveEmpCode);
	        String json = JacksonUtil.getJsonFromEntity(bean, null);
	        
	        // 解析返回结果，重新拼接
	        JSONObject resultJson = JSONObject.fromObject(json);
	        JSONArray resultArray = resultJson.getJSONArray("result");
	        if (resultArray != null && resultArray.size() > 0) {
	            JSONArray row = resultArray.getJSONArray(0);
	            Integer resultCode = row.getInt(0);
	            String resultMsg = row.getString(1);
	            if (resultCode == 1) {
	                this.setJsonString("{\"success\":true,\"msg\":\"" + resultMsg + "\"}");
	            } else {
	                this.setJsonString("{\"success\":false,\"msg\":\"" + resultMsg + "\"}");
	            }
	        } else {
	            this.setJsonString("{\"success\":false,\"msg\":\"审核失败\"}");
	        }
	    } catch (Exception e) {
	        log.error("审核入库单异常", e);
	        this.setJsonString("{\"success\":false,\"msg\":\"" + e.getMessage() + "\"}");
	    }
	    return SUCCESS;
	}
	
	// ==================== 设备整机出库单列表 ====================
	@SuppressWarnings("unchecked")
	public String getCPDeviceOrderList() {
	    Map<String, String> map = new HashMap<String, String>();
	    if (null != jsonString && !"".equals(jsonString)) {
	        JSONObject jsonObject = JSONObject.fromObject(jsonString);
	        map = (Map) jsonObject;
	    }
	    PageBean bean = productDao.getCPDeviceOrderList(limit, start, map);
	    String json = JacksonUtil.getJsonFromEntity(bean, null);
	    this.setJsonString(json);
	    return SUCCESS;
	}

	// ==================== 设备整机出库明细查询 ====================
	@SuppressWarnings("unchecked")
	public String getCPDeviceOrderDetailList() {
	    Map<String, String> map = new HashMap<String, String>();
	    if (null != jsonString && !"".equals(jsonString)) {
	        JSONObject jsonObject = JSONObject.fromObject(jsonString);
	        map = (Map) jsonObject;
	    }
	    PageBean bean = productDao.getCPDeviceOrderDetailList(limit, start, map);
	    String json = JacksonUtil.getJsonFromEntity(bean, null);
	    this.setJsonString(json);
	    return SUCCESS;
	}

	// ==================== 保存设备整机出库单 ====================
	public String saveCPDeviceOrder() {
	    try {
	        if (mainJson == null || mainJson.trim().isEmpty()) {
	            this.setJsonString("{\"success\":false,\"msg\":\"主表单数据不能为空\"}");
	            return SUCCESS;
	        }
	        if (detailJson == null || detailJson.trim().isEmpty()) {
	            this.setJsonString("{\"success\":false,\"msg\":\"明细数据不能为空\"}");
	            return SUCCESS;
	        }

	        CPDeviceOrder main = (CPDeviceOrder) JacksonUtil.getEntityFromJson(mainJson, CPDeviceOrder.class, null);
	        
	        JSONArray detailArr = JSONArray.fromObject(detailJson);
	        List<CPDeviceOrderDetail> detailList = new ArrayList<CPDeviceOrderDetail>();
	        for (int i = 0; i < detailArr.size(); i++) {
	            JSONObject itemObj = detailArr.getJSONObject(i);
	            CPDeviceOrderDetail detail = (CPDeviceOrderDetail) JacksonUtil.getEntityFromJson(itemObj.toString(), CPDeviceOrderDetail.class, null);
	            detailList.add(detail);
	        }

	        productDao.saveCPDeviceOrder(operType, main, detailList);
	        this.setJsonString("{\"success\":true}");
	    } catch (Exception e) {
	        log.error("保存设备出库单异常", e);
	        this.setJsonString("{\"success\":false,\"msg\":\"" + e.getMessage() + "\"}");
	    }
	    return SUCCESS;
	}

	// ==================== 删除设备整机出库单 ====================
	public String delCPDeviceOrder() {
	    try {
	        JSONObject jsonObject = JSONObject.fromObject(jsonString);
	        Integer orderId = jsonObject.getInt("order_id");
	        
	        if (orderId == null || orderId <= 0) {
	            this.setJsonString("{\"success\":false,\"msg\":\"请选择要删除的数据\"}");
	            return SUCCESS;
	        }
	        
	        productDao.delCPDeviceOrderDetailByOrderId(orderId);
	        productDao.delCPDeviceOrderById(orderId);
	        this.setJsonString("{\"success\":true,\"msg\":\"删除成功\"}");
	    } catch (Exception e) {
	        log.error("删除设备出库单异常", e);
	        this.setJsonString("{\"success\":false,\"msg\":\"" + e.getMessage() + "\"}");
	    }
	    return SUCCESS;
	}

	// ==================== 审核设备整机出库单 ====================
	@SuppressWarnings("unchecked")
	public String confirmCPDeviceOrder() {
	    try {
	        JSONObject jsonObject = JSONObject.fromObject(jsonString);
	        Integer orderId = jsonObject.getInt("order_id");
	        String confirmEmp = jsonObject.getString("confirm_emp");
	        
	        if (orderId == null || orderId <= 0) {
	            this.setJsonString("{\"success\":false,\"msg\":\"请选择要审核的数据\"}");
	            return SUCCESS;
	        }
	        
	        PageBean bean = productDao.confirmCPDeviceOrder(orderId, confirmEmp);
	        String json = JacksonUtil.getJsonFromEntity(bean, null);
	        
	        JSONObject resultJson = JSONObject.fromObject(json);
	        JSONArray resultArray = resultJson.getJSONArray("result");
	        if (resultArray != null && resultArray.size() > 0) {
	            JSONArray row = resultArray.getJSONArray(0);
	            Integer resultCode = row.getInt(0);
	            String resultMsg = row.getString(1);
	            if (resultCode == 1) {
	                this.setJsonString("{\"success\":true,\"msg\":\"" + resultMsg + "\"}");
	            } else {
	                this.setJsonString("{\"success\":false,\"msg\":\"" + resultMsg + "\"}");
	            }
	        } else {
	            this.setJsonString("{\"success\":false,\"msg\":\"审核失败\"}");
	        }
	    } catch (Exception e) {
	        log.error("审核设备出库单异常", e);
	        this.setJsonString("{\"success\":false,\"msg\":\"" + e.getMessage() + "\"}");
	    }
	    return SUCCESS;
	}

	// ==================== 根据产品编码获取BOM零件清单 ====================
	public String getBomByProductCode() {
	    try {
	        JSONObject jsonObject = JSONObject.fromObject(jsonString);
	        String productCode = jsonObject.getString("product_code");
	        List<CPBom> bomList = productDao.getBomByProductCode(productCode);
	        String json = JacksonUtil.getJsonFromEntity(bomList, null);
	        this.setJsonString(json);
	    } catch (Exception e) {
	        log.error("获取BOM异常", e);
	        this.setJsonString("{\"success\":false,\"msg\":\"" + e.getMessage() + "\"}");
	    }
	    return SUCCESS;
	}
	
	// ==================== 保存零件出库单 ====================
	public String saveCPStockVoucherOut() {
	    try {
	        if (mainJson == null || mainJson.trim().isEmpty()) {
	            this.setJsonString("{\"success\":false,\"msg\":\"主表单数据不能为空\"}");
	            return SUCCESS;
	        }
	        if (detailJson == null || detailJson.trim().isEmpty()) {
	            this.setJsonString("{\"success\":false,\"msg\":\"明细数据不能为空\"}");
	            return SUCCESS;
	        }

	        CPStockVoucher main = (CPStockVoucher) JacksonUtil.getEntityFromJson(mainJson, CPStockVoucher.class, null);
	        // confirm_flag 默认为 0
	        if (main.getConfirm_flag() == null || main.getConfirm_flag().isEmpty()) {
	            main.setConfirm_flag("0");
	        }
	        JSONArray detailArr = JSONArray.fromObject(detailJson);
	        List<CPStockVoucherDetail> detailList = new ArrayList<CPStockVoucherDetail>();
	        for (int i = 0; i < detailArr.size(); i++) {
	            JSONObject itemObj = detailArr.getJSONObject(i);
	            // 移除 voucher_id 和 item_id，让数据库自动生成
	            if (itemObj.containsKey("voucher_id")) {
	                itemObj.remove("voucher_id");
	            }
	            if (itemObj.containsKey("item_id")) {
	                itemObj.remove("item_id");
	            }
	            CPStockVoucherDetail detail = (CPStockVoucherDetail) JacksonUtil.getEntityFromJson(itemObj.toString(), CPStockVoucherDetail.class, null);
	            detailList.add(detail);
	        }

	        productDao.saveCPStockVoucherOut(operType, main, detailList);
	        this.setJsonString("{\"success\":true}");
	    } catch (Exception e) {
	        log.error("保存出库单异常", e);
	        this.setJsonString("{\"success\":false,\"msg\":\"" + e.getMessage() + "\"}");
	    }
	    return SUCCESS;
	}

	// ==================== 删除零件出库单 ====================
	public String delCPStockVoucherOut() {
	    try {
	        JSONObject jsonObject = JSONObject.fromObject(jsonString);
	        Integer voucherId = jsonObject.getInt("voucher_id");
	        
	        if (voucherId == null || voucherId <= 0) {
	            this.setJsonString("{\"success\":false,\"msg\":\"请选择要删除的数据\"}");
	            return SUCCESS;
	        }
	        
	        // 先删除明细，再删除主表
	        productDao.delCPStockVoucherDetailOutByVoucherId(voucherId);
	        productDao.delCPStockVoucherOutById(voucherId);
	        
	        this.setJsonString("{\"success\":true,\"msg\":\"删除成功\"}");
	    } catch (Exception e) {
	        log.error("删除出库单异常", e);
	        this.setJsonString("{\"success\":false,\"msg\":\"" + e.getMessage() + "\"}");
	    }
	    return SUCCESS;
	}
	
	// ==================== 审核出库单 ====================
	public String confirmCPStockVoucherOut() {
	    try {
	        JSONObject jsonObject = JSONObject.fromObject(jsonString);
	        Integer voucherId = jsonObject.getInt("voucher_id");
	        String confirmEmp = jsonObject.getString("confirm_emp");
	        
	        if (voucherId == null || voucherId <= 0) {
	            this.setJsonString("{\"success\":false,\"msg\":\"请选择要审核的数据\"}");
	            return SUCCESS;
	        }
	        
	        PageBean bean = productDao.confirmCPStockVoucherOut(voucherId, confirmEmp);
	        String json = JacksonUtil.getJsonFromEntity(bean, null);
	        
	        // 解析返回结果
	        JSONObject resultJson = JSONObject.fromObject(json);
	        JSONArray resultArray = resultJson.getJSONArray("result");
	        if (resultArray != null && resultArray.size() > 0) {
	            JSONArray row = resultArray.getJSONArray(0);
	            Integer resultCode = row.getInt(0);
	            String resultMsg = row.getString(1);
	            
	            if (resultCode == 1) {
	                this.setJsonString("{\"success\":true,\"msg\":\"" + resultMsg + "\"}");
	            } else {
	                this.setJsonString("{\"success\":false,\"msg\":\"" + resultMsg + "\"}");
	            }
	        } else {
	            this.setJsonString("{\"success\":false,\"msg\":\"审核失败\"}");
	        }
	    } catch (Exception e) {
	        log.error("审核出库单异常", e);
	        this.setJsonString("{\"success\":false,\"msg\":\"" + e.getMessage() + "\"}");
	    }
	    return SUCCESS;
	}
	
	// ==================== 查询零件库存 ====================
	public String getPartStock() {
	    try {
	        JSONObject jsonObject = JSONObject.fromObject(jsonString);
	        Integer partId = jsonObject.getInt("part_id");
	        
	        // 查询库存
	        Integer currentStock = productDao.getPartStock(partId);
	        if (currentStock == null) {
	            currentStock = 0;
	        }
	        
	        this.setJsonString("{\"success\":true,\"currentStock\":" + currentStock + "}");
	    } catch (Exception e) {
	        log.error("查询库存异常", e);
	        this.setJsonString("{\"success\":false,\"msg\":\"" + e.getMessage() + "\"}");
	    }
	    return SUCCESS;
	}
	
	// ==================== 保存供应商 + 零件-供应商关联 ====================
	public String saveCPPartSupplierWithSupplier() {
	    try {
	        JSONObject jsonObject = JSONObject.fromObject(jsonString);
	        
	        // 1. 先保存供应商到 zd_cp_supplier
	        CPSupplier supplier = new CPSupplier();
	        String supplierCode = "GYS" + System.currentTimeMillis();
	        supplier.setSupplier_code(supplierCode);
	        supplier.setSupplier_name(jsonObject.getString("supplier_name"));
	        supplier.setContact(jsonObject.optString("supplier_contact"));
	        supplier.setPhone(jsonObject.optString("supplier_phone"));
	        supplier.setSupply_type(jsonObject.optInt("supplier_type", 0) == 0 ? "线下" : "线上");
	        supplier.setAddress(jsonObject.optString("supplier_address"));
	        supplier.setStatus(1);
	        supplier.setCreate_time(new Date());
	        Integer supplierId = productDao.saveCPSupplierAndGetId(supplier);
	        
	        // 2. 再保存零件-供应商关联到 zd_cp_part_supplier
	        CPPartSupplier partSupplier = new CPPartSupplier();
	        partSupplier.setPart_id(jsonObject.getInt("part_id"));
	        partSupplier.setSupplier_id(supplierId);
	        partSupplier.setPurchase_price(jsonObject.optDouble("purchase_price"));  // 接收采购单价
	        partSupplier.setPurchase_link(jsonObject.optString("purchase_link"));
	        partSupplier.setSupply_type(jsonObject.optInt("supplier_type", 0));
	        partSupplier.setStatus(1);
	        partSupplier.setCreate_time(new Date());
	        productDao.saveOrUpdateCPPartSupplier(partSupplier);
	        
	        this.setJsonString("{\"success\":true,\"msg\":\"供应商及关联添加成功\"}");
	    } catch (Exception e) {
	        log.error("保存供应商及关联异常", e);
	        this.setJsonString("{\"success\":false,\"msg\":\"" + e.getMessage() + "\"}");
	    }
	    return SUCCESS;
	}
	
	// ==================== 保存零件入库单 ====================
	public String saveCPStockVoucherIn() {
	    try {
	        if (mainJson == null || mainJson.trim().isEmpty()) {
	            this.setJsonString("{\"success\":false,\"msg\":\"主表单数据不能为空\"}");
	            return SUCCESS;
	        }
	        if (detailJson == null || detailJson.trim().isEmpty()) {
	            this.setJsonString("{\"success\":false,\"msg\":\"明细数据不能为空\"}");
	            return SUCCESS;
	        }
	
	        CPStockVoucher main = (CPStockVoucher) JacksonUtil.getEntityFromJson(mainJson, CPStockVoucher.class, null);
	        // confirm_flag 默认为 0
	        if (main.getConfirm_flag() == null || main.getConfirm_flag().isEmpty()) {
	            main.setConfirm_flag("0");
	        }
	        
	        JSONArray detailArr = JSONArray.fromObject(detailJson);
	        List<CPStockVoucherDetail> detailList = new ArrayList<CPStockVoucherDetail>();
	        for (int i = 0; i < detailArr.size(); i++) {
	            JSONObject itemObj = detailArr.getJSONObject(i);
	            // 移除 voucher_id 和 item_id，让数据库自动生成
	            if (itemObj.containsKey("voucher_id")) {
	                itemObj.remove("voucher_id");
	            }
	            if (itemObj.containsKey("item_id")) {
	                itemObj.remove("item_id");
	            }
	            CPStockVoucherDetail detail = (CPStockVoucherDetail) JacksonUtil.getEntityFromJson(itemObj.toString(), CPStockVoucherDetail.class, null);
	            detailList.add(detail);
	        }
	
	        productDao.saveCPStockVoucherIn(operType, main, detailList);
	        this.setJsonString("{\"success\":true}");
	    } catch (Exception e) {
	        log.error("保存入库单异常", e);
	        this.setJsonString("{\"success\":false,\"msg\":\"" + e.getMessage() + "\"}");
	    }
	    return SUCCESS;
	}	
	// ==================== 获取零件库存中的序列号 ====================
	public String getSnCodeByPartId() {
	    try {
	        JSONObject jsonObject = JSONObject.fromObject(jsonString);
	        Integer partId = jsonObject.getInt("part_id");
	        
	        List<String> snList = productDao.getSnCodeByPartId(partId);
	        String json = JacksonUtil.getJsonFromEntity(snList, null);
	        this.setJsonString(json);
	    } catch (Exception e) {
	        log.error("查询序列号异常", e);
	        this.setJsonString("{\"success\":false,\"msg\":\"" + e.getMessage() + "\"}");
	    }
	    return SUCCESS;
	}
	
	@SuppressWarnings("unchecked")
	public String getCPStockVoucherOutList(){
	    Map<String, String> map = new HashMap<String, String>();
	    if (null != jsonString && !"".equals(jsonString)) {
	        JSONObject jasonObject = JSONObject.fromObject(jsonString);
	        map = (Map) jasonObject;
	    }
	    // ========== 如果前端没有传 acct_type，默认查询入库（1_开头） ==========
	    if (map.get("acct_type") == null || map.get("acct_type").trim().isEmpty()) {
	        map.put("acct_type", "1%");
	    }	    
	    PageBean bean = productDao.getCPStockVoucherOutList(limit, start, map);
	    String json = JacksonUtil.getJsonFromEntity(bean, null);
	    this.setJsonString(json);
	    return SUCCESS;
	}
	// ==================== 根据产品编码和版本号获取BOM中所有零件ID ====================
	public String getCPBomPartIdsByProductCodeAndVersion() {
	    try {
	        JSONObject jsonObject = JSONObject.fromObject(jsonString);
	        String productCode = jsonObject.getString("product_code");
	        String bomVersion = jsonObject.getString("bom_version");
	        
	        List<Integer> partIds = productDao.getCPBomPartIdsByProductCodeAndVersion(productCode, bomVersion);
	        
	        // 空值保护
	        if (partIds == null) {
	            partIds = new ArrayList<Integer>();
	        }
	        
	        // 构建返回JSON
	        JSONObject result = new JSONObject();
	        result.put("success", true);
	        result.put("data", partIds);
	        this.setJsonString(result.toString());
	    } catch (Exception e) {
	        log.error("获取BOM零件ID异常", e);
	        JSONObject result = new JSONObject();
	        result.put("success", false);
	        result.put("msg", e.getMessage());
	        this.setJsonString(result.toString());
	    }
	    return SUCCESS;
	}
	// ==================== GET SET ====================
	public String getCodes() {
		return codes;
	}

	public void setCodes(String codes) {
		this.codes = codes;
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

	public String getJsonString() {
		return jsonString;
	}

	public void setJsonString(String jsonString) {
		this.jsonString = jsonString;
	}

	public ProductDao getProductDao() {
		return productDao;
	}

	public void setProductDao(ProductDao productDao) {
		this.productDao = productDao;
	}

	public CommonDao getCommonDao() {
		return commonDao;
	}

	public void setCommonDao(CommonDao commonDao) {
		this.commonDao = commonDao;
	}

	public CPPart getCppart() {
		return cppart;
	}

	public void setCppart(CPPart cppart) {
		this.cppart = cppart;
	}

	public CPBom getCpBom() {
		return cpBom;
	}

	public void setCpBom(CPBom cpBom) {
		this.cpBom = cpBom;
	}
	
	public CPSupplier getCpsupplier() {
	    return cpsupplier;
	}

	public void setCpsupplier(CPSupplier cpsupplier) {
	    this.cpsupplier = cpsupplier;
	}

	// 必须生成 getter / setter ！！！
	public File getImportFile() {
	    return importFile;
	}
	public void setImportFile(File importFile) {
	    this.importFile = importFile;
	}
	public String getImportFileFileName() {
	    return importFileFileName;
	}
	public void setImportFileFileName(String importFileFileName) {
	    this.importFileFileName = importFileFileName;
	}
	public String getImportFileContentType() {
	    return importFileContentType;
	}
	public void setImportFileContentType(String importFileContentType) {
	    this.importFileContentType = importFileContentType;
	}
	
	public CPPartSupplier getCppartSupplier() {
	    return cppartSupplier;
	}
	public void setCppartSupplier(CPPartSupplier cppartSupplier) {
	    this.cppartSupplier = cppartSupplier;
	}

	public Integer getPartId() {
	    return partId;
	}
	public void setPartId(Integer partId) {
	    this.partId = partId;
	}
	
	public Integer getPsId() {
	    return psId;
	}
	public void setPsId(Integer psId) {
	    this.psId = psId;
	}
	
	public String getOperType() {
	    return operType;
	}
	public void setOperType(String operType) {
	    this.operType = operType;
	}

	public String getMainJson() {
	    return mainJson;
	}
	public void setMainJson(String mainJson) {
	    this.mainJson = mainJson;
	}

	public String getDetailJson() {
	    return detailJson;
	}
	public void setDetailJson(String detailJson) {
	    this.detailJson = detailJson;
	}
	public Integer getApply_id() {
	    return apply_id;
	}
	public void setApply_id(Integer apply_id) {
	    this.apply_id = apply_id;
	}
	public CPPurchaseApply getCpPurchaseApply() {
		return cpPurchaseApply;
	}

	public void setCpPurchaseApply(CPPurchaseApply cpPurchaseApply) {
		this.cpPurchaseApply = cpPurchaseApply;
	}

	public CPPurchaseApplyDetail getCpPurchaseApplyDetail() {
		return cpPurchaseApplyDetail;
	}

	public void setCpPurchaseApplyDetail(CPPurchaseApplyDetail cpPurchaseApplyDetail) {
		this.cpPurchaseApplyDetail = cpPurchaseApplyDetail;
	}
	
	public String getApprove_emp_code() {
	    return approve_emp_code;
	}
	
	public void setApprove_emp_code(String approve_emp_code) {
	    this.approve_emp_code = approve_emp_code;
	}

	public Integer getVoucher_id() {
		return voucher_id;
	}

	public void setVoucher_id(Integer voucherId) {
		voucher_id = voucherId;
	}
	
	public CPDeviceOrder getCpDeviceOrder() {
	    return cpDeviceOrder;
	}
	public void setCpDeviceOrder(CPDeviceOrder cpDeviceOrder) {
	    this.cpDeviceOrder = cpDeviceOrder;
	}
	public CPDeviceOrderDetail getCpDeviceOrderDetail() {
	    return cpDeviceOrderDetail;
	}
	public void setCpDeviceOrderDetail(CPDeviceOrderDetail cpDeviceOrderDetail) {
	    this.cpDeviceOrderDetail = cpDeviceOrderDetail;
	}
	   public File getAttachment() {
        return attachment;
    }
    public void setAttachment(File attachment) {
        this.attachment = attachment;
    }
    public String getAttachmentFileName() {
        return attachmentFileName;
    }
    public void setAttachmentFileName(String attachmentFileName) {
        this.attachmentFileName = attachmentFileName;
    }
    public String getAttachmentContentType() {
        return attachmentContentType;
    }
    public void setAttachmentContentType(String attachmentContentType) {
        this.attachmentContentType = attachmentContentType;
    }
}