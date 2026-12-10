import "./SettingsList.css";
import arrowLeft from "../../assets/icons/arrow-left.svg";
import chevronRight from "../../assets/icons/chevron-right.svg";
import { Link } from "react-router-dom";
import { useContext } from "react";
import { SettingsContext } from "../../context/SettingsContext";

function SettingsList() {

    const { settings, setSettings } = useContext (SettingsContext);

    function changeTemperature (value){
        setSettings(prev => ({
            ...prev,
            temperature: value
        }));
    }

    return (
        <>
            <div className="settings_list__container">
                <Link to="/">
                    <img className="settings_list__back" src={arrowLeft}></img>
                </Link>
                <div className="sector settings_list__1setting settings_list__units">
                    <h1 className="settings_list__header">Единицы измерения</h1>
                    <div className="settings_list__param">
                        <h2 className="settings_list__name">Температура</h2>
                        <div className="settings_list__options">
                            <label>
                                <input 
                                    type="radio"
                                    name="temperature"
                                    value="celsius"
                                    checked={settings.temperature === "celsius"}
                                    onchange={()=> changeTemperature("celsius")}
                                    />
                                Цельсий (°C)
                            </label>
                            <label>
                                <input
                                    type="radio"
                                    name="temperature"
                                    value="celsius"
                                    checked={settings.temperature === "fahrenheit"}
                                    onChange={() => changeTemperature("fahrenheit")} 
                                    />
                                Фаренгейт (°F)
                            </label>
                        </div>
                    </div>
                    <div className="settings_list__param">
                        <h2 className="settings_list__name">Скорость ветра</h2>
                        <div className="settings_list__options">
                            <label>
                                <input type="radio" name="wind" value="mps"  />
                                м/с
                            </label>
                            <label>
                                <input type="radio" name="wind" value="kps" />
                                км/ч
                            </label>
                            <label>
                                <input type="radio" name="wind" value="mph" />
                                миль/ч
                            </label>
                            <label>
                                <input type="radio" name="wind" value="kn" />
                                узлы
                            </label>
                        </div>
                    </div>
                    <div className="settings_list__param">
                        <h2 className="settings_list__name">Осадки</h2>
                        <div className="settings_list__options">
                            <label>
                                <input type="radio" name="precipitation" value="mm" />
                                мм
                            </label>
                            <label>
                                <input type="radio" name="precipitation" value="in" />
                                дюйм
                            </label>
                        </div>
                    </div>
                </div>
            </div>
            <div className="settings_list">
                <div className="sector settings_list__1setting">
                    <h1 className="settings_list__header">Язык</h1>
                    <div className="settings_list__param">
                        <div className="settings_list__options">
                            <label>
                                <input type="radio" name="language" value="russian" />
                                Русский
                            </label>
                            <label>
                                <input type="radio" name="language" value="english" />
                                Английский
                            </label>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default SettingsList;