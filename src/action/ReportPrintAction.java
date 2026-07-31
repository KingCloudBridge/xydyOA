package action;

import java.io.ByteArrayInputStream;
import java.io.FileInputStream;
import java.io.InputStream;
import java.sql.Connection;
import java.sql.SQLException;
import java.util.HashMap;
import java.util.Iterator;
import java.util.Map;

import javax.servlet.ServletContext;

import org.apache.struts2.ServletActionContext;
import org.hibernate.SessionFactory;
import org.springframework.orm.hibernate3.SessionFactoryUtils;

import net.sf.jasperreports.engine.JRExporter;
import net.sf.jasperreports.engine.JRExporterParameter;
import net.sf.jasperreports.engine.JasperCompileManager;
import net.sf.jasperreports.engine.JasperExportManager;
import net.sf.jasperreports.engine.JasperFillManager;
import net.sf.jasperreports.engine.JasperPrint;
import net.sf.jasperreports.engine.JasperReport;
import net.sf.jasperreports.engine.export.JRXlsExporter;
import net.sf.json.JSONObject;

import com.opensymphony.xwork2.ActionSupport;

/**
 * 报表打印
 */
public class ReportPrintAction extends ActionSupport
{
	private static final long serialVersionUID = 1L;
	SessionFactory sessionFactory;
	private String paramJson;
	private String fileName;
	private String code;

	public SessionFactory getSessionFactory()
	{
		return sessionFactory;
	}

	public void setSessionFactory(SessionFactory sessionFactory)
	{
		this.sessionFactory = sessionFactory;
	}

	public String getParamJson()
	{
		return paramJson;
	}

	public void setParamJson(String paramJson)
	{
		this.paramJson = paramJson;
	}

	public String getFileName()
	{
		return fileName;
	}

	public void setFileName(String fileName)
	{
		this.fileName = fileName;
	}

	public void setCode(String code)
	{
		this.code = code;
	}

	public String getCode()
	{
		return code;
	}

	/**
	 * 生成pdf文件在浏览器中显示以供打印或保存
	 * 
	 * JasperReport工作流程：
	 * 1.准备jrxml文件
	 * 2.用Jasper编译管理类生成JasperReport对象
	 * 3.用Jasper填充管理类生成JasperPrint对象，参数是第二步生成的编译后的对象，报表sql所用参数Map，一个连接对象
	 * 4.准备好生成后的pdf名称，用Jasper导出管理类生成pdf文件
	 * 最后用浏览器打开文件实现预览
	 * @return
	 */
	public String toPrint()
	{
    	Map<String, Object> parameters = new HashMap<String, Object> ();
    	if(null != paramJson && !"".equals(paramJson))
    	{
    		JSONObject jsonObject = JSONObject.fromObject(paramJson);
    		Iterator<?> it = jsonObject.keys();
    		while (it.hasNext())
    		{
    			String key = String.valueOf(it.next());
    			Object value = (Object) jsonObject.get(key);
    			parameters.put(key, value);
    		}
    	}
    	Connection connection = null;
    	try {
    		connection = SessionFactoryUtils.getDataSource(sessionFactory).getConnection();
    		ServletContext context = ServletActionContext.getServletContext();
    		String dir = "reporttemplate";
    		String path = context.getRealPath(dir) + "\\";
    		String jrxmlName = (String) parameters.get("reportid") + ".jrxml";
    		JasperReport jrreport = JasperCompileManager.compileReport(path + jrxmlName);
    		JasperPrint jrprint = JasperFillManager.fillReport(jrreport, parameters, connection);
    		String pdfName = (String) parameters.get("reportid") + ".pdf";
    		JasperExportManager.exportReportToPdfFile(jrprint, path + pdfName);
    		this.setFileName(pdfName);
    	} catch (Exception ex) {
    		ex.printStackTrace();
    	}
    	finally
    	{
    		if(connection != null)
				try
				{
					connection.close();
				} catch (SQLException e)
				{
					e.printStackTrace();
				}
    	}
    	return SUCCESS;
	}
	
	public InputStream getToExcel()
	{
		String filename = "";
    	Map<String, Object> parameters = new HashMap<String, Object> ();
    	if(null != paramJson && !"".equals(paramJson))
    	{
    		JSONObject jsonObject = JSONObject.fromObject(paramJson);
    		Iterator<?> it = jsonObject.keys();
    		while (it.hasNext())
    		{
    			String key = String.valueOf(it.next());
    			Object value = (Object) jsonObject.get(key);
    			parameters.put(key, value);
    		}
    	}
    	Connection connection = null;
    	try {
    		connection = SessionFactoryUtils.getDataSource(sessionFactory).getConnection();
    		ServletContext context = ServletActionContext.getServletContext();
    		String dir = "reporttemplate";
    		String path = context.getRealPath(dir) + "\\";
    		String jrxmlName = (String) parameters.get("reportid") + ".jrxml";
    		JasperReport jrreport = JasperCompileManager.compileReport(path + jrxmlName);
    		JasperPrint jrprint = JasperFillManager.fillReport(jrreport, parameters, connection);
    		String xlsName = (String) parameters.get("reportid") + ".xls";
    		
    		JRExporter exporter = new JRXlsExporter();
    		exporter.setParameter(JRExporterParameter.OUTPUT_FILE_NAME, path + xlsName);
    		exporter.setParameter(JRExporterParameter.JASPER_PRINT, jrprint);
    		exporter.exportReport();
    		
    		filename = path + xlsName;
    	} catch (Exception ex) {
    		ex.printStackTrace();
    	}
    	finally
    	{
    		if(connection != null)
				try
				{
					connection.close();
				} catch (SQLException e)
				{
					e.printStackTrace();
				}
    	}
    	InputStream is = null;
		byte[] b = null;
		try
		{
			is = new FileInputStream(filename);
			b = new byte[is.available()];
			is.read(b);
			is.close();
			this.setCode(new String(filename.substring(filename.lastIndexOf("\\")).getBytes("GBK"), "ISO-8859-1"));
		} catch (Exception e)
		{
			e.printStackTrace();
		}
		
		return new ByteArrayInputStream(b);
	}
}