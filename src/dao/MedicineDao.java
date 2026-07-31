package dao;

import java.util.List;
import java.util.Map;

import medicine.YhDruginfo;
import medicine.YhHospAtfCasInfo;
import medicine.YhManufacture;
import medicine.YhPartType;
import medicine.YhPartinfo;
import util.PageBean;
/**
 * @author aaron
 * @date : 2015-12-1 上午09:45:31
 */
public interface MedicineDao {

	/**
	 * 药盒零件Action
	 */
	
	/**
	 * 获取药盒零件
	 * @param pageSize
	 * @param pageNo
	 * @return
	 */
	@SuppressWarnings("unchecked")
	public PageBean getYhPartInfo(int pageSize, int pageNo);

	/**
	 * 保存药盒零件
	 * @param yhp
	 * @return
	 */
	public boolean saveYhPartInfo(YhPartinfo yhp);

	/**
	 * 修改药盒零件
	 * @param yhp
	 * @return
	 */
	public boolean updateYhPartInfo(YhPartinfo yhp);

	/**
	 * 删除 药盒零件
	 * @param yhp
	 * @return
	 */
	public boolean delYhPartInfo(YhPartinfo yhp);

	/**
	 * 
	 * @param pageSize
	 * @param pageNo
	 * @param map
	 * @return
	 */
	@SuppressWarnings("unchecked")
	public PageBean getYhDrugInfo(int pageSize, int pageNo, Map<String, Object> map);

	/**
	 * 
	 * @param yhd
	 * @param yhDrugLogEmpname 
	 * @return
	 */
	public boolean saveYhDrugInfo(YhDruginfo yhd, String yhDrugLogEmpname);

	/**
	 * 
	 * @param yhd
	 * @param yhDrugLogEmpname 
	 * @return
	 */
	public boolean updateYhDrugInfo(YhDruginfo yhd, String yhDrugLogEmpname);

	/**
	 * 
	 * @param yhd
	 * @param yhDrugLogEmpname 
	 * @return
	 */
	public boolean delYhDrugInfo(YhDruginfo yhd, String yhDrugLogEmpname);

	/**
	 * 
	 * @param pageSize
	 * @param pageNo
	 * @param map
	 * @return
	 */
	@SuppressWarnings("unchecked")
	public PageBean getYhPartType(int pageSize, int pageNo,  Map<String, String> map);

	/**
	 * 
	 * @param yhpt
	 * @return
	 */
	public boolean saveYhPartType(YhPartType yhpt);

	/**
	 * 
	 * @param yhpt
	 * @return
	 */
	public boolean updateYhPartType(YhPartType yhpt);

	/**
	 * 
	 * @param yhpt
	 * @return
	 */
	public boolean delYhPartType(YhPartType yhpt);



	/**
	 * 获取药品厂家字典
	 * @param pageSize
	 * @param pageNo
	 * @return
	 */
	@SuppressWarnings("unchecked")
	public PageBean getYhManufacture(int pageSize, int pageNo,
			Map<String, String> map);

	/***
	 * 
	 * @param yhmf
	 * @return
	 */
	public boolean saveYhManufacture(YhManufacture yhmf);

	/**
	 * 
	 * @param yhmf
	 * @return
	 */
	public boolean updateYhManufacture(YhManufacture yhmf);

	/**
	 * 
	 * @param yhmf
	 * @return
	 */
	public boolean delYhManufacture(YhManufacture yhmf);

	/***
	 * 获取药盒医疗机构详细信息
	 * @param pageSize
	 * @param pageNo
	 * @return
	 */
	@SuppressWarnings("unchecked")
	public PageBean getYhHospAtfCasInfo(int pageSize, int pageNo,
			Map<String, String> map);

	/***
	 * 保存药盒医疗机构详细信息
	 * @param yhaf
	 * @return
	 */
	public boolean saveYhHospAtfCasInfo(YhHospAtfCasInfo yhaf);

	/***
	 * 修改药盒医疗机构详细信息
	 * @param yhaf
	 * @return
	 */
	public boolean updateYhHospAtfCasInfo(YhHospAtfCasInfo yhaf);

	/***
	 * 删除药盒医疗机构详细信息
	 * @param yhaf
	 * @return
	 */
	public boolean delYhHospAtfCasInfo(YhHospAtfCasInfo yhaf);

	/**
	 * 查询药盒医疗机构列表
	 * @param pageSize
	 * @param pageNo
	 * @return
	 */
	@SuppressWarnings("unchecked")
	public PageBean queryYhHospital(int pageSize, int pageNo,Map<String, String> map);

	/**
	 * 获取药品信息日志列表
	 * @param pageSize
	 * @param pageNo
	 * @return
	 */
	@SuppressWarnings("unchecked")
	public PageBean getYhDrugInfoLog(int pageSize, int pageNo);

	public Object yhLog(String drugCode, String logEmpname, String logType);

	//Bridge begin
	
	public List<Object[]> getOutputExcelDrugInfo(final Map<String, String> conditions);
	
	public boolean cancelYhDrugInfo(final Map<String, String> conditions);
	
	/**
	 * 
	 * @param pageSize
	 * @param pageNo
	 * @param map
	 * @return
	 */
	@SuppressWarnings("unchecked")
	public PageBean getYhDrugInfoAll(int pageSize, int pageNo, Map<String, Object> map);

	
	//Bridge end

	

	

	/**
	 * 药盒零件END
	 */


}
