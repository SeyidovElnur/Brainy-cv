import React, { useState } from 'react'
import "./costom.css"

function Costom() {
    // Состояние для отслеживания активной вкладки
    const [activeTab, setActiveTab] = useState('dizayn');
    const [fontSize, setFontSize] = useState(14);
    const [headerSize, setHeaderSize] = useState(24);
    const [selectedColor, setSelectedColor] = useState('white');

    return (
        <div className="costom-btn-wrapper">
            <div className="costom-btn">
                <div className="dizayn-btn">
                    {/* Кнопка Dizayn */}
                    <button
                        className={activeTab === 'dizayn' ? 'dizayn-btn-in' : 'dizayn-btn-format'}
                        onClick={() => setActiveTab('dizayn')}
                    >
                        <img
                            /* Если активна — иконка 6, если нет — иконка 5 */
                            src={activeTab === 'dizayn' ? "../src/img/Mask group.svg" : "../src/img/Mask group (5).svg"}
                            alt="Dizayn Icon"
                            className='dizayn-btn-img'
                        />
                        <p>Dizayn</p>
                    </button>

                    {/* Кнопка Format */}
                    <button
                        className={activeTab === 'format' ? 'dizayn-btn-in' : 'dizayn-btn-format'}
                        onClick={() => setActiveTab('format')}
                    >
                        <img
                            /* Аналогично: активная кнопка получает иконку 6 */
                            src={activeTab === 'format' ? "../src/img/Mask group (6).svg" : "../src/img/Mask group (1).svg"}
                            alt="Format Icon"
                            className='dizayn-btn-img'
                        />
                        <p>Format</p>
                    </button>
                </div>
            </div>

            {/* Контейнер choose-color теперь общий, внутри меняется только контент */}
            <div className="choose-color">
                {activeTab === 'dizayn' ? (
                    // ТВОЙ СТАРЫЙ КОД ДЛЯ DIZAYN
                    <>
                        <div className="color-default">
                            <h3>Rənglər</h3>
                            <div className="circle-colors">
    {/* Группа 1: Белый (Default) и Серый */}
    <div className="circle-color">
        <div 
            onClick={() => setSelectedColor('white')} 
            style={{ position: 'relative', cursor: 'pointer', width: '48px', height: '48px', backgroundColor: 'white', borderRadius: '50%', border: '1px solid #ccc' }}
        >
            {selectedColor === 'white' && (
                <img src="../src/img/material-symbols-light_done.svg" alt="" className='success-img' style={{ position: 'absolute', zIndex: '1' }} />
            )}
        </div>
        
        <div 
            onClick={() => setSelectedColor('gray')} 
            style={{ position: 'relative', cursor: 'pointer', marginTop: '16px' }}
        >
            {selectedColor === 'gray' && (
                <img src="../src/img/material-symbols-light_done.svg" alt="" className='success-img' style={{ position: 'absolute', zIndex: '1' }} />
            )}
            <div className="gray-color"></div>
        </div>
    </div>

    {/* Группа 2: Черный и Желтый */}
    <div className="circle-color">
        <div style={{ position: 'relative', cursor: 'pointer' }} onClick={() => setSelectedColor('black')}>
            {selectedColor === 'black' && <img src="../src/img/material-symbols-light_done.svg" alt="" className='success-img' style={{ position: 'absolute', zIndex: '1' }} />}
            <div className="black-color"></div>
        </div>
        
        <div style={{ position: 'relative', cursor: 'pointer', marginTop: '16px' }} onClick={() => setSelectedColor('yellow')}>
            {selectedColor === 'yellow' && <img src="../src/img/material-symbols-light_done.svg" alt="" className='success-img' style={{ position: 'absolute', zIndex: '1' }} />}
            <div className="yellow-color"></div>
        </div>
    </div>

    {/* Группа 3: Синий и Голубой */}
    <div className="circle-color">
        <div style={{ position: 'relative', cursor: 'pointer' }} onClick={() => setSelectedColor('blue')}>
            {selectedColor === 'blue' && <img src="../src/img/material-symbols-light_done.svg" alt="" className='success-img' style={{ position: 'absolute', zIndex: '1' }} />}
            <div className="blue-color"></div>
        </div>

        <div style={{ position: 'relative', cursor: 'pointer', marginTop: '16px' }} onClick={() => setSelectedColor('sky')}>
            {selectedColor === 'sky' && <img src="../src/img/material-symbols-light_done.svg" alt="" className='success-img' style={{ position: 'absolute', zIndex: '1' }} />}
            <div className="sky-color"></div>
        </div>
    </div>

    {/* Группа 4: Зеленый */}
    <div className="circle-color">
        <div style={{ position: 'relative', cursor: 'pointer' }} onClick={() => setSelectedColor('green')}>
            {selectedColor === 'green' && <img src="../src/img/material-symbols-light_done.svg" alt="" className='success-img' style={{ position: 'absolute', zIndex: '1' }} />}
            <div className="green-color"></div>
        </div>
    </div>
</div>
                        </div>

                        <div className="cv-styles">
                            <h3>Templates</h3>
                            <div className="cv-example">
                                <div className="cv-style">
                                    <img src="../src/img/cv_template_05 1.svg" alt="" className='cv-foto' />
                                    <img src="../src/img/cv_template_6 1.svg" alt="" className='cv-foto' />
                                </div>
                                <div className="cv-style">
                                    <img src="../src/img/5217846 1.svg" alt="" className='cv-foto' />
                                    <img src="../src/img/7054766d4ff27ac792d74ce68cb70f9d 1.svg" alt="" className='cv-foto' />
                                </div>
                            </div>
                        </div>
                    </>
                ) : (
                    // КОД ДЛЯ FORMAT (согласно картинке)
                    <div className="format-content" style={{ padding: '20px 32px' }}>
                        <h3 style={{ color: '#232962', fontSize: '20px', marginBottom: '30px' }}>Font Formatı</h3>

                        <div style={{ marginBottom: '20px' }}>
                            <p style={{ color: '#232962', marginBottom: '8px' }}>Font Stili</p>
                            <select style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid gray' }}>
                                <option>Poppins</option>
                            </select>
                        </div>

                        <div style={{ marginBottom: '20px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', color: '#232962' }}>
                                <span>Font Ölçüsü</span>
                                <span>{fontSize}px</span>
                            </div>
                            <input
                                type="range"
                                min="10"
                                max="30"
                                value={fontSize}
                                onChange={(e) => setFontSize(e.target.value)}
                                style={{ width: '100%' }}
                            />
                        </div>

                        <div style={{ marginBottom: '20px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', color: '#232962' }}>
                                <span>Başlıq Ölçüsü</span>
                                <span>{headerSize}px</span>
                            </div>
                            <input
                                type="range"
                                min="10"
                                max="50"
                                value={headerSize}
                                onChange={(e) => setHeaderSize(e.target.value)}
                                style={{ width: '100%' }}
                            />
                        </div>

                        <div style={{ marginBottom: '20px' }}>
                            <p style={{ color: '#232962' }}>Bölmə aralığı</p>
                            <input type="range" style={{ width: '100%' }} />
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}

export default Costom