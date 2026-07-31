package action;

import java.io.BufferedInputStream;
import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileNotFoundException;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import javax.servlet.ServletContext;
import javax.servlet.http.HttpServletResponse;
import material.InStock;
import material.InStockDetail;
import material.InStockDevice;
import material.InStockQuestion;
import material.Invoice;
import material.PurchaseOrder;
import material.PurchaseOrderDetail;
import material.PurchaseReqDetail;
import material.SaleOrder;
import material.SaleOrderDetail;
import material.ShipReq;
import material.ShipReqDetail;
import material.Stock;
import net.sf.json.JSONObject;
import org.apache.commons.io.IOUtils;
import org.apache.struts2.ServletActionContext;
import service.MaterialService;
import util.CharCodeUtil;
import util.FileUtil;
import util.JacksonUtil;
import util.PageBean;
import com.documents4j.api.DocumentType;
import com.documents4j.api.IConverter;
import com.documents4j.job.LocalConverter;
import com.opensymphony.xwork2.ActionContext;
import com.opensymphony.xwork2.ActionSupport;
import fr.opensagres.xdocreport.core.XDocReportException;
import fr.opensagres.xdocreport.document.IXDocReport;
import fr.opensagres.xdocreport.document.registry.XDocReportRegistry;
import fr.opensagres.xdocreport.template.IContext;
import fr.opensagres.xdocreport.template.TemplateEngineKind;
public class MaterialAction extends ActionSupport
{
	private static final long serialVersionUID = 1L;
	private String jsonString;
	private int limit;
	private int start;
	private String empCode;
	private String empName;   
	private Integer sId;
    
	private MaterialService materialService;

	public void setMaterialService(MaterialService materialService)
	{
		this.materialService = materialService;
	}
	public Integer getSId()
	{
		return sId;
	}
	public void setSId(Integer sId)
	{
		this.sId = sId;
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
	//------------------------------------------------采购申请单--------------------------------------------------
	// 采购申请列表
	@SuppressWarnings("unchecked")
	public String getPurchaseReqPage()
	{
		Map<String, String> map = new HashMap<String, String>();
		if (null != jsonString && !"".equals(jsonString))
		{
			JSONObject jasonObject = JSONObject.fromObject(jsonString);
			map = (Map) jasonObject;
		}
		PageBean bean = materialService.getPurchaseReqPage(limit, start,map);
		String json = JacksonUtil.getJsonFromEntity(bean, "yyyy-MM-dd HH:mm:ss");
		this.setJsonString(json);
		return SUCCESS;
	}
	private Integer supplierId;
	
	public Integer getSupplierId()
	{
		return supplierId;
	}
	public void setSupplierId(Integer supplierId)
	{
		this.supplierId = supplierId;
	}
	// 根据产品列表生成采购申请计划
	public String createPurchaseReq()
	{
        Integer result = materialService.createPurchaseReq(supplierId,reqId,empCode,empName);
		setJsonString("{success:true,reqId:"+result+"}");
		return SUCCESS;
	}
	// 保存采购申请
	public String updatePurchaseReq()
	{
        materialService.updatePurchaseReq(reqId);
		setJsonString("{success:true}");
		return SUCCESS;
	}
	private PurchaseReqDetail purchaseReqDetail;
	
	private int reqId;
	public int getReqId()
	{
		return reqId;
	}
	public void setReqId(int reqId)
	{
		this.reqId = reqId;
	}
	// 获取采购申请明细列表
	public String getPurchaseReqDetailByCode()
	{
		List<Object[]> list= materialService.getPurchaseReqDetailByCode(reqId);
		String json = JacksonUtil.getJsonFromEntity(list, "yyyy-MM-dd HH:mm:ss");
		this.setJsonString(json);
		return SUCCESS;
	}
	
	// 获取采购申请明细列表
	@SuppressWarnings("unchecked")
	public String getPurchaseReqDetailByEmp()
	{
		
		Map<String, String> map = new HashMap<String, String>();
		if (null != jsonString && !"".equals(jsonString))
		{
			JSONObject jasonObject = JSONObject.fromObject(jsonString);
			map = (Map) jasonObject;
		}
		List<PurchaseReqDetail> list= materialService.getPurchaseReqDetailByEmp(map);
		String json = JacksonUtil.getJsonFromEntity(list, "yyyy-MM-dd HH:mm:ss");
		this.setJsonString(json);
		return SUCCESS;
	}
	// 更新采购申请明细
	public String updatePurchaseReqDetail()
	{
		purchaseReqDetail = (PurchaseReqDetail) JacksonUtil.getEntityFromJson(jsonString,PurchaseReqDetail.class, "yyyy-MM-dd HH:mm:ss");
		materialService.updatePurchaseReqDetail(purchaseReqDetail);
		setJsonString("{success:true}"); 
		return SUCCESS;
	}
	// 删除采购申请明细
	public String delPurchaseReqDetail()
	{
		purchaseReqDetail = (PurchaseReqDetail) JacksonUtil.getEntityFromJson(jsonString,PurchaseReqDetail.class, "yyyy-MM-dd HH:mm:ss");
		materialService.delPurchaseReqDetail(purchaseReqDetail);
		setJsonString("{success:true}");
		return SUCCESS;
	}
	// 部门审核
	public String confirmDept()
	{
		materialService.confirmDept(reqId, empCode, empName);
		setJsonString("{success:true}");
		return SUCCESS;
	}
	// 生成采购订单
	public String createPurchaseOrder()
	{
		materialService.createPurchaseOrder(reqId, empCode, empName);
		setJsonString("{success:true}");
		return SUCCESS;
	}
	//---------------------------------------------------------采购订单----------------------------------------------------
	private PurchaseOrder purchaseOrder;
	private int orderId;

	public int getOrderId()
	{
		return orderId;
	}
	public void setOrderId(int orderId)
	{
		this.orderId = orderId;
	}
	// 采购订单列表
	@SuppressWarnings("unchecked")
	public String getPurchaseOrderPage()
	{
		Map<String, String> map = new HashMap<String, String>();
		if (null != jsonString && !"".equals(jsonString))
		{
			JSONObject jasonObject = JSONObject.fromObject(jsonString);
			map = (Map) jasonObject;
		}
		PageBean bean = materialService.getPurchaseOrderPage(limit, start,map);
		String json = JacksonUtil.getJsonFromEntity(bean, "yyyy-MM-dd HH:mm:ss");
		this.setJsonString(json);
		return SUCCESS;
	}
	// 根据采购订单生成入库单
	public String createInStock()
	{
        Integer result = materialService.createInStock(inId,orderId,empCode,empName);
		setJsonString("{success:true,inId:"+result+"}");
		return SUCCESS;
	}
	// 保存采购订单
	public String savePurchaseOrder()
	{
		purchaseOrder = (PurchaseOrder) JacksonUtil.getEntityFromJson(jsonString,PurchaseOrder.class, "yyyy-MM-dd HH:mm:ss");
		materialService.savePurchaseOrder(purchaseOrder);
		setJsonString("{success:true}");
		return SUCCESS;
	}
	// 修改采购订单
	public String updatePurchaseOrder()
	{
		purchaseOrder = (PurchaseOrder) JacksonUtil.getEntityFromJson(jsonString,PurchaseOrder.class, "yyyy-MM-dd HH:mm:ss");
		materialService.updatePurchaseOrder(purchaseOrder);
		setJsonString("{success:true}");
		return SUCCESS;
	}
	// 撤销采购订单
	public String canclePurchaseOrder()
	{
		materialService.canclePurchaseOrder(reqId);
		setJsonString("{success:true}");
		return SUCCESS;
	}
	private File	attachment;
	private String	attachmentFileName;
	public File getAttachment()
	{
		return attachment;
	}
	public void setAttachment(File attachment)
	{
		this.attachment = attachment;
	}
	public String getAttachmentFileName()
	{
		return attachmentFileName;
	}
	public void setAttachmentFileName(String attachmentFileName)
	{
		this.attachmentFileName = attachmentFileName;
	}
	public String uploadPurchaseOrder()
	{
		try
		{
			ServletContext context = ServletActionContext.getServletContext();
			SimpleDateFormat dateformat = new SimpleDateFormat("yyyy-MM");
			String dir = "/upload/material/";
			String path =  "porder/"+ dateformat.format(new Date())+"/"+orderId+"/";
			String tomcatPath = context.getRealPath(dir);
			File saveDir = FileUtil.getDirectory(tomcatPath);
			attachmentFileName = java.net.URLDecoder.decode(attachmentFileName,"UTF-8");
			File attachmentFile = new File(saveDir + File.separator + attachmentFileName);
			FileUtil.copy(attachment, attachmentFile);
			materialService.updatePurchaseOrder(orderId,path+attachmentFileName);
			setJsonString("{success:true}");
		} catch (IOException e)
		{
			setJsonString("{failure:true}");
			e.printStackTrace();
		}
		return SUCCESS;
	}
    private String contentType;     // 保存文件类型
    private String filename;        // 保存时的文件名
	public String getContentType() {
		return contentType;
	}
	public void setContentType(String contentType) {
		this.contentType = contentType;
	}
	public String getFilename() {
		return filename;
	}
	public void setFilename(String filename) {
		this.filename = filename;
	}
	//提供struts配置文件使用
	private InputStream inputStream;
	public InputStream getInputStream() {
		return inputStream;
	}
	public void setInputStream(InputStream inputStream) {
		this.inputStream = inputStream;
	}
	public InputStream getDownLoadFile() throws Exception
	{
		
		ServletContext context = ServletActionContext.getServletContext();
		String dir = "/upload/material/";
		String tomcatPath = context.getRealPath(dir);
		String filePath = "";
		// 下载保存时的文件名和被下载的文件名一样
		filename = java.net.URLDecoder.decode(filename,"UTF-8");
		filePath = tomcatPath +File.separator + filename;
		inputStream = new FileInputStream(new File(filePath));
		
		contentType = "application/x-msdownload";
		filename = CharCodeUtil.toUTF8String(filename);//对下载的文件名按照UTF-8进行编码，解决下载窗口中的中文乱码问题
		
		byte[] b = null;
		inputStream = new FileInputStream(filePath);
		b = new byte[inputStream.available()];
		inputStream.read(b);
		inputStream.close();
		return new ByteArrayInputStream(b);
	}

	private PurchaseOrderDetail purchaseOrderDetail;
	// 获取采购订单明细列表
	public String getPurchaseOrderDetailByCode()
	{
		List<Object[]> list= materialService.getPurchaseOrderDetailByCode(orderId);
		String json = JacksonUtil.getJsonFromEntity(list, "yyyy-MM-dd HH:mm:ss");
		this.setJsonString(json);
		return SUCCESS;
	}
	// 增加采购订单明细
	public String savePurchaseOrderDetail()
	{
		purchaseOrderDetail = (PurchaseOrderDetail) JacksonUtil.getEntityFromJson(jsonString,PurchaseOrderDetail.class, "yyyy-MM-dd HH:mm:ss");
		materialService.savePurchaseOrderDetail(purchaseOrderDetail);
		setJsonString("{success:true}");
		return SUCCESS;
	}
	// 更新采购订单明细
	public String updatePurchaseOrderDetail()
	{
		purchaseOrderDetail = (PurchaseOrderDetail) JacksonUtil.getEntityFromJson(jsonString,PurchaseOrderDetail.class, "yyyy-MM-dd HH:mm:ss");
		materialService.updatePurchaseOrderDetail(purchaseOrderDetail);
		setJsonString("{success:true}");
		return SUCCESS;
	}
	// 删除采购订单明细
	public String delPurchaseOrderDetail()
	{
		purchaseOrderDetail = (PurchaseOrderDetail) JacksonUtil.getEntityFromJson(jsonString,PurchaseOrderDetail.class, "yyyy-MM-dd HH:mm:ss");
		materialService.delPurchaseOrderDetail(purchaseOrderDetail);
		setJsonString("{success:true}");
		return SUCCESS;
	}
	//----------------------------------------------------------订单入库---------------------------------------------------
	private InStock inStock;
	private Integer inId;
	
	public Integer getInId()
	{
		return inId;
	}
	public void setInId(Integer inId)
	{
		this.inId = inId;
	}
	// 订单入库列表
	@SuppressWarnings("unchecked")
	public String getInStockPage()
	{
		Map<String, String> map = new HashMap<String, String>();
		if (null != jsonString && !"".equals(jsonString))
		{
			JSONObject jasonObject = JSONObject.fromObject(jsonString);
			map = (Map) jasonObject;
		}
		PageBean bean = materialService.getInStockPage(limit, start,map);
		String json = JacksonUtil.getJsonFromEntity(bean, "yyyy-MM-dd HH:mm:ss");
		this.setJsonString(json);
		return SUCCESS;
	}
	// 保存订单入库
	public String saveInStock()
	{
		materialService.saveInStock(inId,empCode,empName);
		setJsonString("{success:true}");
		return SUCCESS;
	}
	// 修改订单入库
	public String updateInStock()
	{
		inStock = (InStock) JacksonUtil.getEntityFromJson(jsonString,InStock.class, "yyyy-MM-dd HH:mm:ss");
		materialService.updateInStock(inStock);
		setJsonString("{success:true}");
		return SUCCESS;
	}
	// 删除订单入库
	public String delInStock()
	{
		materialService.delInStock(inId);
		setJsonString("{success:true}");
		return SUCCESS;
	}
	private InStockDetail inStockDetail;
	// 获取订单入库明细列表
	public String getInStockDetailByCode()
	{
		List<Object[]> list= materialService.getInStockDetailByCode(inId);
		String json = JacksonUtil.getJsonFromEntity(list, "yyyy-MM-dd HH:mm:ss");
		this.setJsonString(json);
		return SUCCESS;
	}
	// 增加订单入库明细
	public String saveInStockDetail()
	{
		inStockDetail = (InStockDetail) JacksonUtil.getEntityFromJson(jsonString,InStockDetail.class, "yyyy-MM-dd HH:mm:ss");
		materialService.saveInStockDetail(inStockDetail);
		setJsonString("{success:true}");
		return SUCCESS;
	}
	// 更新订单入库明细
	public String updateInStockDetail()
	{
		inStockDetail = (InStockDetail) JacksonUtil.getEntityFromJson(jsonString,InStockDetail.class, "yyyy-MM-dd HH:mm:ss");
		materialService.updateInStockDetail(inStockDetail);
		setJsonString("{success:true}");
		return SUCCESS;
	}
	// 删除订单入库明细
	public String delInStockDetail()
	{
		inStockDetail = (InStockDetail) JacksonUtil.getEntityFromJson(jsonString,InStockDetail.class, "yyyy-MM-dd HH:mm:ss");
		materialService.delInStockDetail(inStockDetail);
		setJsonString("{success:true}");
		return SUCCESS;
	}
	private InStockQuestion inStockQuestion;
	// 获取订单问题记录列表
	public String getInStockQuestionByCode()
	{
		List<Object[]> list= materialService.getInStockQuestionByCode(inId);
		String json = JacksonUtil.getJsonFromEntity(list, "yyyy-MM-dd HH:mm:ss");
		this.setJsonString(json);
		return SUCCESS;
	}
	// 增加订单问题记录
	public String saveInStockQuestion()
	{
		inStockQuestion = (InStockQuestion) JacksonUtil.getEntityFromJson(jsonString,InStockQuestion.class, "yyyy-MM-dd HH:mm:ss");
		materialService.saveInStockQuestion(inStockQuestion);
		setJsonString("{success:true}");
		return SUCCESS;
	}
	// 更新订单问题记录
	public String updateInStockQuestion()
	{
		inStockQuestion = (InStockQuestion) JacksonUtil.getEntityFromJson(jsonString,InStockQuestion.class, "yyyy-MM-dd HH:mm:ss");
		materialService.updateInStockQuestion(inStockQuestion);
		setJsonString("{success:true}");
		return SUCCESS;
	}
	// 删除订单问题记录
	public String delInStockQuestion()
	{
		inStockQuestion = (InStockQuestion) JacksonUtil.getEntityFromJson(jsonString,InStockQuestion.class, "yyyy-MM-dd HH:mm:ss");
		materialService.delInStockQuestion(inStockQuestion);
		setJsonString("{success:true}");
		return SUCCESS;
	}
	
	private InStockDevice inStockDevice;
	// 获取设备列表
	public String getInStockDeviceByCode()
	{
		List<Object[]> list= materialService.getInStockDeviceByCode(inId,sId);
		String json = JacksonUtil.getJsonFromEntity(list, "yyyy-MM-dd HH:mm:ss");
		this.setJsonString(json);
		return SUCCESS;
	}
	// 增加设备记录
	public String saveInStockDevice()
	{
		inStockDevice = (InStockDevice) JacksonUtil.getEntityFromJson(jsonString,InStockDevice.class, "yyyy-MM-dd HH:mm:ss");
		materialService.saveInStockDevice(inStockDevice);
		setJsonString("{success:true}");
		return SUCCESS;
	}
	// 更新设备记录
	public String updateInStockDevice()
	{
		inStockDevice = (InStockDevice) JacksonUtil.getEntityFromJson(jsonString,InStockDevice.class, "yyyy-MM-dd HH:mm:ss");
		materialService.updateInStockDevice(inStockDevice);
		setJsonString("{success:true}");
		return SUCCESS;
	}
	// 删除设备记录
	public String delInStockDevice()
	{
		inStockDevice = (InStockDevice) JacksonUtil.getEntityFromJson(jsonString,InStockDevice.class, "yyyy-MM-dd HH:mm:ss");
		materialService.delInStockDevice(inStockDevice);
		setJsonString("{success:true}");
		return SUCCESS;
	}
	//---------------------------------------------------------销售订单----------------------------------------------------
	private SaleOrder saleOrder;
	private int sorderId;
	public int getSorderId()
	{
		return sorderId;
	}
	public void setSorderId(int sorderId)
	{
		this.sorderId = sorderId;
	}
	// 销售订单列表
	@SuppressWarnings("unchecked")
	public String getSaleOrderPage()
	{
		Map<String, String> map = new HashMap<String, String>();
		if (null != jsonString && !"".equals(jsonString))
		{
			JSONObject jasonObject = JSONObject.fromObject(jsonString);
			map = (Map) jasonObject;
		}
		PageBean bean = materialService.getSaleOrderPage(limit, start,map);
		String json = JacksonUtil.getJsonFromEntity(bean, "yyyy-MM-dd HH:mm:ss");
		this.setJsonString(json);
		return SUCCESS;
	}
	// 根据产品列表生成销售订单
	public String createSaleOrder()
	{
        Integer result = materialService.createSaleOrder(supplierId,sorderId,empCode,empName);
		setJsonString("{success:true,sorderId:"+result+"}");
		return SUCCESS;
	}
	// 确认销售订单并导出word
	public String confirmSaleOrder()
	{
		materialService.confirmSaleOrder(sorderId);
		setJsonString("{success:true}");
		return SUCCESS;
	}
	// 保存客户信息
	public String updateSaleOrder()
	{
		saleOrder = (SaleOrder) JacksonUtil.getEntityFromJson(jsonString,SaleOrder.class, "yyyy-MM-dd HH:mm:ss");
		materialService.updateSaleOrder(saleOrder);
		setJsonString("{success:true}");
		return SUCCESS;
	}
	private String previewFlag;
	
	public String getPreviewFlag()
	{
		return previewFlag;
	}
	public void setPreviewFlag(String previewFlag)
	{
		this.previewFlag = previewFlag;
	}
	public void createWord()
	{
		ServletContext servletContext = ServletActionContext.getServletContext();
		String tomcatPath = servletContext.getRealPath("/downLoad/");
		SimpleDateFormat dateformat = new SimpleDateFormat("yyyy-MM-dd");
		String path =  tomcatPath +"/temp/";
		String resultWord="";
		try {
            File p = new File(path);
			if (p != null && !p.exists()) {
				p.mkdirs();
			}
            FileUtil.deleteOnlyFile(new File(path));
            
            filename = java.net.URLDecoder.decode(filename,"UTF-8");
            File docx = new File(tomcatPath+filename);
            XDocReportRegistry registry = XDocReportRegistry.getRegistry();
            IXDocReport report = registry.loadReport(new FileInputStream(docx),TemplateEngineKind.Velocity);
            IContext context = report.createContext();
           
            if ("/sale.docx".equals(filename))
			{
            	resultWord= path+"/"+dateformat.format(new Date())+"-"+sorderId+"sale.docx";
            	context = materialService.initSaleOrderWord(sorderId,context, report);
			}
            if ("/ship.docx".equals(filename))
			{
            	resultWord= path+"/"+dateformat.format(new Date())+"-"+shipId+"ship.docx";
            	context = materialService.initShipReqWord(shipId, context, report);
			}
            OutputStream out = new FileOutputStream(resultWord);
            report.process(context, out);
            if("1".equals(previewFlag)){
            	generatePDF(resultWord, path+"/"+dateformat.format(new Date())+"-"+sorderId+"sale.pdf");
            }else if("2".equals(previewFlag)){
            	generatePDF(resultWord, path+"/"+dateformat.format(new Date())+"-"+shipId+"ship.pdf");
            }else{
            	downloadTemplate(resultWord);
            }
        } catch (IOException e) {
            e.printStackTrace();
        } catch (XDocReportException e) {
            e.printStackTrace();
        }
	}
	private void downloadTemplate(String filePath){
		HttpServletResponse response = (HttpServletResponse)
		ActionContext.getContext().get(org.apache.struts2.StrutsStatics.HTTP_RESPONSE);
        try {
            File docx = new File(filePath);
            BufferedInputStream br = new BufferedInputStream(new FileInputStream(docx));
            byte[] buf = new byte[1024];
            int len = 0;
            response.reset();
            response.setContentType("application/x-msdownload");
            response.setHeader("Content-Disposition", "attachment; filename="+docx.getName());
            OutputStream out = response.getOutputStream();
            while ((len = br.read(buf)) > 0){
                out.write(buf, 0, len);
            }
            br.close();
            out.close();
        } catch (IOException e) {
            e.printStackTrace();
        } catch (Exception e){
            e.printStackTrace();
        }
	}
	private void generatePDF(String inputPath,String outputPath){
		InputStream inputStream=null;
		OutputStream outputStream = null;
        try
		{
			inputStream = new FileInputStream(new File(inputPath));
			outputStream = new FileOutputStream(new File(outputPath));
			IConverter converter = LocalConverter.builder().build();
			converter.convert(inputStream).as(DocumentType.DOCX).to(outputStream).as(DocumentType.PDF).execute();
			
			HttpServletResponse response = (HttpServletResponse)
			ActionContext.getContext().get(org.apache.struts2.StrutsStatics.HTTP_RESPONSE);

		 	response.reset();
	        response.setContentType("application/pdf");

            File file = new File(outputPath);
            FileInputStream fileInputStream = new FileInputStream(file);
            outputStream = response.getOutputStream();
            IOUtils.write(IOUtils.toByteArray(fileInputStream), outputStream);
            response.setHeader("Content-Disposition","inline; filename= file");
            outputStream.flush();
	
		} catch (FileNotFoundException e)
		{
			e.printStackTrace();
		} catch (Exception e)
		{
			e.printStackTrace();
		}finally{
			if (outputStream!=null)
			{
				try
				{
					outputStream.close();
				} catch (IOException e)
				{
					e.printStackTrace();
				}
			}
			if (inputStream!=null)
			{
				try
				{
					inputStream.close();
				} catch (IOException e)
				{
					e.printStackTrace();
				}
			}
		}
	}
	// 删除销售订单
	public String delSaleOrder()
	{
		materialService.delSaleOrder(sorderId);
		setJsonString("{success:true}");
		return SUCCESS;
	}
	// 撤销销售订单
	public String cancleSaleOrder()
	{
		materialService.cancleSaleOrder(sorderId);
		setJsonString("{success:true}");
		return SUCCESS;
	}
	private SaleOrderDetail saleOrderDetail;
	// 获取销售订单明细列表
	private String isSave;
	
	public String getIsSave()
	{
		return isSave;
	}
	public void setIsSave(String isSave)
	{
		this.isSave = isSave;
	}
	public String getSaleOrderDetailByCode()
	{
		List<Object[]> list= materialService.getSaleOrderDetailByCode(sorderId,isSave);
		String json = JacksonUtil.getJsonFromEntity(list, "yyyy-MM-dd HH:mm:ss");
		this.setJsonString(json);
		return SUCCESS;
	}
	// 增加销售订单明细
	public String saveSaleOrderDetail()
	{
		saleOrderDetail = (SaleOrderDetail) JacksonUtil.getEntityFromJson(jsonString,SaleOrderDetail.class, "yyyy-MM-dd HH:mm:ss");
		materialService.saveSaleOrderDetail(saleOrderDetail);
		setJsonString("{success:true}");
		return SUCCESS;
	}
	// 更新销售订单明细
	public String updateSaleOrderDetail()
	{
		saleOrderDetail = (SaleOrderDetail) JacksonUtil.getEntityFromJson(jsonString,SaleOrderDetail.class, "yyyy-MM-dd HH:mm:ss");
		materialService.updateSaleOrderDetail(saleOrderDetail);
		setJsonString("{success:true}");
		return SUCCESS;
	}
	// 删除销售订单明细
	public String delSaleOrderDetail()
	{
		saleOrderDetail = (SaleOrderDetail) JacksonUtil.getEntityFromJson(jsonString,SaleOrderDetail.class, "yyyy-MM-dd HH:mm:ss");
		materialService.delSaleOrderDetail(saleOrderDetail);
		setJsonString("{success:true}");
		return SUCCESS;
	}
	//---------------------------------------------------------发货申请----------------------------------------------------
	private ShipReq shipReq;
	private int shipId;

	public int getShipId()
	{
		return shipId;
	}
	public void setShipId(int shipId)
	{
		this.shipId = shipId;
	}
	// 根据销售订单生成发货申请
	public String createShipReq()
	{
        Integer result = materialService.createShipReq(shipId,sorderId,empCode,empName);
		setJsonString("{success:true,shipId:"+result+"}");
		return SUCCESS;
	}
	@SuppressWarnings("unchecked")
	public String getShipReqPage()
	{
		Map<String, String> map = new HashMap<String, String>();
		if (null != jsonString && !"".equals(jsonString))
		{
			JSONObject jasonObject = JSONObject.fromObject(jsonString);
			map = (Map) jasonObject;
		}
		PageBean bean = materialService.getShipReqPage(limit, start,map);
		String json = JacksonUtil.getJsonFromEntity(bean, "yyyy-MM-dd HH:mm:ss");
		this.setJsonString(json);
		return SUCCESS;
	}
	public String saveShipReq()
	{
		materialService.saveShipReq(shipId,empCode,empName);
		setJsonString("{success:true}");
		return SUCCESS;
	}
	
	public String updateShipReq()
	{
		shipReq = (ShipReq) JacksonUtil.getEntityFromJson(jsonString,ShipReq.class, "yyyy-MM-dd HH:mm:ss");
		materialService.updateShipReq(shipReq);
		setJsonString("{success:true}");
		return SUCCESS;
	}
	public String saveExpress()
	{
		shipReq = (ShipReq) JacksonUtil.getEntityFromJson(jsonString,ShipReq.class, "yyyy-MM-dd HH:mm:ss");
		materialService.saveExpress(shipReq);
		setJsonString("{success:true}");
		return SUCCESS;
	}
	public String uploadOutStock()
	{
		try
		{
			ServletContext context = ServletActionContext.getServletContext();
			SimpleDateFormat dateformat = new SimpleDateFormat("yyyy-MM");
			String dir = "/upload/material/";
			String path =  "ship/"+ dateformat.format(new Date())+"/"+shipId+"/";
			String tomcatPath = context.getRealPath(dir+path);
			File saveDir = FileUtil.getDirectory(tomcatPath);
			attachmentFileName = java.net.URLDecoder.decode(attachmentFileName,"UTF-8");
			File attachmentFile = new File(saveDir + File.separator + attachmentFileName);
			FileUtil.copy(attachment, attachmentFile);
			materialService.updateOutStock(shipId,path+attachmentFileName);
			setJsonString("{success:true}");
		} catch (IOException e)
		{
			setJsonString("{failure:true}");
			e.printStackTrace();
		}
		return SUCCESS;
	}
	public void showShipReqAttachMent()
	{
		HttpServletResponse response = (HttpServletResponse)
		ActionContext.getContext().get(org.apache.struts2.StrutsStatics.HTTP_RESPONSE);
		ServletContext context = ServletActionContext.getServletContext();
	 	response.reset();
	 	InputStream inputStream=null;
		OutputStream outputStream = null;
        try {
        	filename = java.net.URLDecoder.decode(filename,"UTF-8");
    	 	int index = filename.lastIndexOf(".");
    	 	String result= filename.substring(index+1);
    	 	if ("jpg".equalsIgnoreCase(result)||"jpeg".equalsIgnoreCase(result))
    		{
    	 		response.setContentType("image/jpeg");
    		}
    	 	if ("png".equalsIgnoreCase(result))
    		{
    	 		response.setContentType("image/png");
    		}
    	 	if ("pdf".equalsIgnoreCase(result))
    		{
    	 		response.setContentType("application/pdf");
    		}
        	String tomcatPath = context.getRealPath("/upload/material/"+filename);
            File file = new File(tomcatPath);
            inputStream = new FileInputStream(file);
            outputStream = response.getOutputStream();
            IOUtils.write(IOUtils.toByteArray(inputStream), outputStream);
            response.setHeader("Content-Disposition","inline; filename= file");
            outputStream.flush();
        } catch (Exception e) {
            e.printStackTrace();
        }finally{
			if (outputStream!=null)
			{
				try
				{
					outputStream.close();
				} catch (IOException e)
				{
					e.printStackTrace();
				}
			}
			if (inputStream!=null)
			{
				try
				{
					inputStream.close();
				} catch (IOException e)
				{
					e.printStackTrace();
				}
			}
		}
	}
	
	private ShipReqDetail shipReqDetail;
	public String getShipReqDetailByCode()
	{
		List<Object[]> list= materialService.getShipReqDetailByCode(shipId);
		String json = JacksonUtil.getJsonFromEntity(list, "yyyy-MM-dd HH:mm:ss");
		this.setJsonString(json);
		return SUCCESS;
	}
	public String saveShipReqDetail()
	{
		shipReqDetail = (ShipReqDetail) JacksonUtil.getEntityFromJson(jsonString,ShipReqDetail.class, "yyyy-MM-dd HH:mm:ss");
		materialService.saveShipReqDetail(shipReqDetail);
		setJsonString("{success:true}");
		return SUCCESS;
	}
	public String updateShipReqDetail()
	{
		shipReqDetail = (ShipReqDetail) JacksonUtil.getEntityFromJson(jsonString,ShipReqDetail.class, "yyyy-MM-dd HH:mm:ss");
		materialService.updateShipReqDetail(shipReqDetail);
		setJsonString("{success:true}");
		return SUCCESS;
	}
	// 保存批号
	public String saveShipReqLotNo()
	{
		shipReqDetail = (ShipReqDetail) JacksonUtil.getEntityFromJson(jsonString,ShipReqDetail.class, "yyyy-MM-dd HH:mm:ss");
		materialService.saveShipReqLotNo(shipReqDetail);
		setJsonString("{success:true}");
		return SUCCESS;
	}
	public String delShipReqDetail()
	{
		shipReqDetail = (ShipReqDetail) JacksonUtil.getEntityFromJson(jsonString,ShipReqDetail.class, "yyyy-MM-dd HH:mm:ss");
		materialService.delShipReqDetail(shipReqDetail);
		setJsonString("{success:true}");
		return SUCCESS;
	}
	public String uploadShipReq()
	{
		try
		{
			ServletContext context = ServletActionContext.getServletContext();
			SimpleDateFormat dateformat = new SimpleDateFormat("yyyy-MM");
			String dir = "/upload/material/";
			String path =  "ship/"+ dateformat.format(new Date())+"/"+shipId+"/";
			String tomcatPath = context.getRealPath(dir+path);
			File saveDir = FileUtil.getDirectory(tomcatPath);
			attachmentFileName = java.net.URLDecoder.decode(attachmentFileName,"UTF-8");
			File attachmentFile = new File(saveDir + File.separator + attachmentFileName);
			FileUtil.copy(attachment, attachmentFile);
			materialService.updateShipReq(shipId, path+attachmentFileName);
			setJsonString("{success:true}");
		} catch (IOException e)
		{
			setJsonString("{failure:true}");
			e.printStackTrace();
		}
		return SUCCESS;
	}
	public String confirmOutStock()
	{
		materialService.confirmOutStock(shipId,empCode,empName);
		setJsonString("{success:true}");
		return SUCCESS;
	}
	//查询发票信息
	public String getInvoiceByCode()
	{
		List<Object[]> list= materialService.getInvoiceByCode(sorderId);
		String json = JacksonUtil.getJsonFromEntity(list, "yyyy-MM-dd HH:mm:ss");
		this.setJsonString(json);
		return SUCCESS;
	}
	private Invoice invoice;
	
	public Invoice getInvoice()
	{
		return invoice;
	}
	public void setInvoice(Invoice invoice)
	{
		this.invoice = invoice;
	}
	// 录入发票信息
	public String saveResponseInvoice()
	{
		invoice = (Invoice) JacksonUtil.getEntityFromJson(jsonString,Invoice.class, "yyyy-MM-dd HH:mm:ss");
		materialService.saveResponseInvoice(invoice);
		setJsonString("{success:true}");
		return SUCCESS;
	}
	//--------------------------------------------------库存管理--------------------------------------------------------
	private Stock stock;
	private int stockId;
	
	
	public int getStockId()
	{
		return stockId;
	}
	public void setStockId(int stockId)
	{
		this.stockId = stockId;
	}
	@SuppressWarnings("unchecked")
	public String getStockPage()
	{
		Map<String, String> map = new HashMap<String, String>();
		if (null != jsonString && !"".equals(jsonString))
		{
			JSONObject jasonObject = JSONObject.fromObject(jsonString);
			map = (Map) jasonObject;
		}
		PageBean bean = materialService.getStockPage(limit, start,map);
		String json = JacksonUtil.getJsonFromEntity(bean, "yyyy-MM-dd HH:mm:ss");
		this.setJsonString(json);
		return SUCCESS;
	}
	public String saveStock()
	{
		stock = (Stock) JacksonUtil.getEntityFromJson(jsonString,Stock.class, "yyyy-MM-dd HH:mm:ss");
		materialService.saveStock(stock);
		setJsonString("{success:true}");
		return SUCCESS;
	}
	public String updateStock()
	{
		stock = (Stock) JacksonUtil.getEntityFromJson(jsonString,Stock.class, "yyyy-MM-dd HH:mm:ss");
		materialService.updateStock(stock);
		setJsonString("{success:true}");
		return SUCCESS;
	}
	public String delStock()
	{
		materialService.delStock(stockId);
		setJsonString("{success:true}");
		return SUCCESS;
	}
	
	
}