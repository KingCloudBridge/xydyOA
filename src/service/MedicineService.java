package service;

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
 * @date : 2015-12-1 上午09:53:37
 */
public interface MedicineService {

	/**
	 * 药盒零件Action
	 */
	
	/**获取药盒零件
	 * @param pageSize
	 * @param pageNo
	 * @return
	 */
	@SuppressWarnings("unchecked")
	public PageBean getYhPartInfo(int limit, int start);
	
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
	 * 药盒零件END
	 */
	
	/**
	 * 药品信息Action
	 * 获取药品信息
	 * @param limit
	 * @param start
	 * @param map
	 * @return
	 */
	@SuppressWarnings("unchecked")
	public PageBean getYhDrugInfo(int limit, int start, Map<String, Object> map);

	/**
	 * 保存药品信息
	 * @param yhd
	 * @param yhDrugLogEmpname 
	 * @return
	 */
	public boolean saveYhDrugInfo(YhDruginfo yhd, String yhDrugLogEmpname);

	/**
	 * 修改药品信息
	 * @param yhd
	 * @param yhDrugLogEmpname 
	 * @return
	 */
	public boolean updateYhDrugInfo(YhDruginfo yhd, String yhDrugLogEmpname);

	/**
	 * 删除药品信息
	 * @param yhd
	 * @param yhDrugLogEmpname 
	 * @return
	 */
	public boolean delYhDrugInfo(YhDruginfo yhd, String yhDrugLogEmpname);
	/**
	 * 药品信息END
	 */

	
	/**
	 *  获取零件类型字典
	 * @param limit
	 * @param start
	 * @param map
	 */
	@SuppressWarnings("unchecked")
	public PageBean getYhPartType(int limit, int start,Map<String,String> map);

	/**
	 * 保存零件类型字典
	 * @param yhpt
	 * @return
	 */
	public boolean saveYhPartType(YhPartType yhpt);

	/**
	 * 修改零件类型字典
	 * @param yhpt
	 * @return
	 */
	public boolean updateYhPartType(YhPartType yhpt);

	/**
	 * 删除零件类型字典
	 * @param yhpt
	 * @return
	 */
	public boolean delYhPartType(YhPartType yhpt);


	/**
	 * 获取药品厂家字典
	 * @param limit
	 * @param start
	 * @param map 
	 * @return
	 */
	@SuppressWarnings("unchecked")
	public PageBean getYhManufacture(int limit, int start, Map<String, String> map);

	/**
	 * 保存药品厂家字典
	 * @param yhmf
	 * @return
	 */
	public boolean saveYhManufacture(YhManufacture yhmf);

	/**
	 * 修改药品厂家字典
	 * @param yhmf
	 * @return
	 */
	public boolean updateYhManufacture(YhManufacture yhmf);

	/**
	 * 删除药品厂家字典
	 * @param yhmf
	 * @return
	 */
	public boolean delYhManufacture(YhManufacture yhmf);

	/**
	 * 获取药盒医疗机构详细信息
	 * @param limit
	 * @param start
	 * @return
	 */
	@SuppressWarnings("unchecked")
	public PageBean getYhHospAtfCasInfo(int limit, int start,
			Map<String, String> map);

	/**
	 * 保存药盒医疗机构详细信息
	 * @return
	 */
	public boolean saveYhHospAtfCasInfo(YhHospAtfCasInfo yhaf);

	/**
	 * 修改药盒医疗机构详细信息
	 * @return
	 */
	public boolean updateYhHospAtfCasInfo(YhHospAtfCasInfo yhaf);

	
	/**
	 * 删除药盒医疗机构详细信息
	 * @return
	 */
	public boolean delYhHospAtfCasInfo(YhHospAtfCasInfo yhaf);

	/**
	 * 查询药盒医疗机构列表
	 * @param limit
	 * @param start
	 * @param map 
	 * @return
	 */
	@SuppressWarnings("unchecked")
	public PageBean queryYhHospital(int limit, int start, Map<String, String> map);

	/**
	 * 获取药品信息日志列表
	 * @param limit
	 * @param start
	 * @return
	 */
	@SuppressWarnings("unchecked")
	public PageBean getYhDrugInfoLog(int limit, int start);

	/**
	 * 
	 * @param drugCode
	 * @param logEmpname
	 * @param logType
	 */
	public Object yhLog(String drugCode, String logEmpname, String logType);

	//Bridge begin
	
	public List<Object[]> getOutputExcelDrugInfo(final Map<String, String> conditions);
	
	public  boolean cancelYhDrugInfo(final Map<String, String> conditions);
	
	/**
	 * 药品信息Action
	 * 获取药品信息
	 * @param limit
	 * @param start
	 * @param map
	 * @return
	 */
	@SuppressWarnings("unchecked")
	public PageBean getYhDrugInfoAll(int limit, int start, Map<String, Object> map);
	//Bridge end 
	
}
