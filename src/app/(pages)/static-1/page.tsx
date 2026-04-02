import { cacheLife } from "next/cache";

export default async function Page() {
  "use cache";
  cacheLife({ revalidate: 3600 });
  return (
    <>
      <h1>Static page 1</h1>
      <p>
        Phasellus posuere justo eu orci viverra condimentum. Sed ante ex,
        pretium in diam in, blandit porttitor augue. Sed sed bibendum turpis.
        Suspendisse turpis ex, ornare et faucibus ac, sodales a lorem. Interdum
        et malesuada fames ac ante ipsum primis in faucibus. Sed quis metus mi.
        Proin lobortis pulvinar mi, vel vulputate massa sodales ut.
      </p>
      <p>
        Vestibulum ut lacinia orci, eu viverra dolor. Integer eleifend tincidunt
        lorem, ac rhoncus lectus egestas ut. Quisque gravida in dui a tincidunt.
        Integer id metus vitae dui laoreet faucibus. Morbi commodo ullamcorper
        luctus. Sed vestibulum purus facilisis turpis semper, sodales facilisis
        ligula vulputate. Nulla facilisi. Mauris luctus ac tellus quis
        porttitor. Donec libero ligula, interdum et feugiat sed, varius et erat.
        Sed interdum felis urna, sed volutpat nisl fringilla a. Nunc eget tempus
        dui. Mauris at accumsan libero. Curabitur congue placerat metus.
      </p>
      <p>
        Integer dapibus, est eu luctus sodales, purus ex auctor ex, eget
        imperdiet nisi massa vel dui. Curabitur porta, nulla id euismod
        molestie, orci odio egestas leo, ullamcorper volutpat lorem sapien et
        risus. Nam vestibulum viverra risus sit amet lacinia. Fusce feugiat
        pulvinar eros, sit amet tristique neque elementum a. Sed ullamcorper
        venenatis felis sed consequat. Suspendisse tristique nulla at nisl
        fringilla efficitur. Maecenas dui leo, finibus ac scelerisque et,
        imperdiet eu mauris. In sed ultrices nibh. Aenean quis ante eget risus
        congue iaculis eu ac ante. Pellentesque quis turpis eu nisl condimentum
        dignissim. Aliquam et est nisl. Vivamus nec sapien vel risus luctus
        varius. Morbi in orci enim. Vivamus eleifend leo non diam finibus
        molestie. Cras nec pharetra risus, blandit convallis magna.
      </p>
      <p>
        Integer pulvinar blandit velit a hendrerit. Suspendisse varius justo ac
        interdum feugiat. Nullam id nulla vitae ipsum cursus laoreet. Vestibulum
        bibendum purus ex, nec fringilla sapien fringilla eget. Proin aliquam
        dui et eros dapibus vulputate. Donec nisl ipsum, feugiat ut hendrerit
        quis, varius in felis. Morbi ullamcorper non nisi eu blandit. Nam
        consectetur hendrerit lorem sit amet lobortis. Nullam arcu nisl, rhoncus
        quis nisl eu, tempus viverra lacus. Nunc aliquet et tellus nec
        facilisis. Proin elementum volutpat mattis. Suspendisse ac tempus lorem,
        vel feugiat metus. Sed condimentum enim sed metus iaculis ultrices.
        Proin pellentesque viverra nibh a fringilla. Pellentesque quis erat
        dapibus, facilisis magna et, commodo nisi.
      </p>
      <p>
        Suspendisse semper erat sed facilisis ullamcorper. Nulla scelerisque
        lorem nec arcu tempor dignissim. Proin ullamcorper metus quis nisl
        volutpat gravida. Aliquam dictum orci euismod massa laoreet placerat.
        Donec non mollis metus. Vestibulum lacinia pellentesque accumsan. Ut
        consectetur felis quis elit consequat pulvinar. Vestibulum pharetra orci
        ac venenatis ultrices.
      </p>
      <p>
        Aenean volutpat molestie diam vel pharetra. Mauris sit amet lorem a orci
        commodo ultrices at et arcu. Nunc pretium vehicula nunc, non porttitor
        velit porta eu. Maecenas eros ante, bibendum id felis vitae, fermentum
        elementum eros. Suspendisse convallis urna arcu, vitae viverra metus
        dignissim eget. Vestibulum sed euismod sapien. Phasellus eget imperdiet
        ex. Sed aliquam nisl vel leo facilisis fringilla.
      </p>
      <p>
        Morbi ornare at tortor sit amet efficitur. Sed euismod urna erat, vel
        accumsan velit porttitor eget. Phasellus sit amet eleifend tortor, a
        hendrerit enim. Sed et sollicitudin eros. Cras sed tellus sed neque
        hendrerit eleifend. Donec odio velit, egestas id porttitor id, maximus
        vel tellus. Duis eros libero, eleifend eget velit id, congue elementum
        mauris. In vitae facilisis lectus, ac accumsan magna. Orci varius
        natoque penatibus et magnis dis parturient montes, nascetur ridiculus
        mus. Suspendisse aliquet scelerisque accumsan. Fusce eget orci augue.
      </p>
      <p>
        Sed elit lectus, finibus vitae dui et, accumsan blandit mauris. Vivamus
        at massa molestie, convallis dolor id, suscipit libero. Cras in eleifend
        nulla, non bibendum purus. Curabitur ipsum libero, aliquam in tincidunt
        et, porttitor a nunc. Nullam maximus magna dui, a mollis turpis
        malesuada in. Praesent maximus lorem a lacus feugiat ullamcorper.
        Vivamus nec diam a mauris dapibus dictum. Aenean ultrices arcu ac velit
        pretium, vulputate pharetra eros interdum. Maecenas quis scelerisque
        augue, et tincidunt enim. Aliquam vestibulum mauris at quam fringilla
        lobortis. Sed lacinia euismod ex, at elementum libero vehicula pretium.
        Nullam faucibus lacinia mi convallis dignissim. Nam sollicitudin ligula
        at risus rutrum congue.
      </p>
      <p>
        Mauris finibus lorem in nibh eleifend euismod. Ut tristique venenatis
        porttitor. Nunc eget feugiat leo. Mauris a massa finibus, fringilla
        libero a, tristique lorem. Aliquam tristique eget nisl sed vehicula. Ut
        magna lectus, vestibulum quis fringilla varius, lobortis in metus. Nam
        tristique vel tellus id aliquam. Cras fringilla semper ex, quis semper
        risus blandit vestibulum. Donec sagittis orci dolor, et mollis augue
        ornare vel. Etiam purus orci, cursus nec mattis eget, scelerisque ac
        lectus. Ut pretium cursus ullamcorper. Suspendisse maximus accumsan
        nisl, id rutrum erat egestas sed. Praesent et magna vel urna placerat
        bibendum. In hac habitasse platea dictumst.
      </p>
      <p>
        Integer lobortis massa et tellus dignissim elementum. Vivamus nec magna
        at urna ultricies fermentum. Ut hendrerit ultrices dui ac pulvinar.
        Praesent ut blandit lacus, a porttitor metus. Curabitur pretium rhoncus
        lorem, non vulputate nunc tincidunt vitae. Aliquam erat volutpat. Cras
        dolor erat, tincidunt a efficitur sed, lobortis quis ex.
      </p>
      <p>
        Nullam sit amet posuere tellus. Donec ac tellus sit amet sem tempor
        malesuada a quis sapien. Aenean lorem quam, facilisis gravida quam ac,
        porta ultricies dui. Suspendisse tincidunt cursus elit, vel consequat
        erat. Ut molestie hendrerit maximus. Donec semper ante est, quis rutrum
        erat tempor vitae. Donec faucibus rhoncus mattis. Suspendisse potenti.
        Nulla scelerisque nisi id turpis venenatis, at dictum quam imperdiet.
        Sed massa lectus, euismod vitae posuere in, aliquam id felis. Integer
        pellentesque nisi tortor, non dictum quam lobortis mattis. Fusce in urna
        fringilla, imperdiet risus nec, tincidunt erat. Etiam posuere euismod
        pharetra. Suspendisse mi mauris, vehicula et convallis nec, semper eu
        turpis. Aliquam erat volutpat. Aliquam id velit at velit euismod
        egestas.
      </p>
      <p>
        Sed eleifend ante vitae justo tristique euismod. Cras nec aliquet nunc.
        Phasellus ac justo aliquet, condimentum velit sit amet, aliquet erat.
        Nullam bibendum nulla at dolor congue sagittis. Suspendisse eget viverra
        arcu. Vivamus interdum metus sapien, ut semper ipsum vestibulum eget.
        Cras non molestie ipsum. Suspendisse potenti. Vestibulum ut ornare
        lacus. Sed nec lacus metus.
      </p>
      <p>
        Nullam non lacinia sapien. Mauris quis ligula sed nulla luctus auctor.
        Ut lacinia efficitur mi vitae egestas. Ut ullamcorper dolor vitae arcu
        sagittis, vitae euismod risus venenatis. Vestibulum eu neque ac quam
        eleifend vestibulum. Aliquam vel sem at metus placerat egestas ac in
        nibh. Suspendisse potenti. Morbi posuere, arcu in semper facilisis, odio
        urna suscipit nibh, non vestibulum purus mauris at leo. Phasellus
        elementum id ante nec volutpat. Morbi ac elit sapien. Duis sed dolor
        porttitor, sagittis nisi ut, iaculis sem.
      </p>
      <p>
        Curabitur lacinia elit nisi, ut congue justo malesuada quis. Praesent
        nec ex tempus, commodo elit vitae, scelerisque leo. Nunc id laoreet
        sapien. Curabitur nec lacus ac eros hendrerit tempus quis gravida neque.
        Nulla mollis vulputate erat in vulputate. Nulla molestie augue eu orci
        iaculis rutrum. Vivamus vulputate at sem ut mollis. Maecenas rhoncus
        interdum ex, ac venenatis purus rhoncus ut. Nunc mi ligula, placerat at
        laoreet eu, cursus sit amet augue. Vivamus ex mi, aliquam efficitur ex
        vitae, suscipit porttitor enim. Fusce luctus magna ac feugiat ultrices.
      </p>
      <p>
        Etiam eu iaculis augue. Sed in facilisis magna, a bibendum tortor.
        Curabitur gravida turpis nec arcu suscipit accumsan. Vestibulum
        vulputate consequat sollicitudin. Duis vitae facilisis arcu. Nulla
        mattis dictum lorem, eu pellentesque dolor consequat sed. Proin
        pulvinar, turpis sit amet efficitur rhoncus, lectus urna aliquet justo,
        suscipit sagittis lorem quam id dolor.
      </p>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin lacus
        libero, lacinia in dolor eget, tincidunt sodales ligula. Aliquam
        ultrices ut sem vitae viverra. Maecenas ligula magna, iaculis eu finibus
        a, molestie quis augue. Vestibulum feugiat neque eget justo placerat,
        vitae mattis massa finibus. Vivamus sit amet eros ut neque laoreet
        dignissim. Morbi sit amet luctus magna. Sed sit amet nulla et nibh
        euismod sodales id at felis. Maecenas malesuada ipsum eu finibus rutrum.
        Vestibulum maximus ullamcorper placerat. Fusce nunc risus, iaculis eget
        gravida sit amet, ornare vitae odio. Vivamus sit amet neque augue.
        Pellentesque pharetra semper risus in luctus. Proin quis eleifend urna.
        Pellentesque eu condimentum quam. Etiam in lectus facilisis, lacinia
        diam a, euismod mauris.
      </p>
      <p>
        Phasellus massa neque, mattis nec congue ac, ultrices sed elit.
        Curabitur vel leo euismod justo dictum sollicitudin. Aliquam auctor,
        enim non dignissim consequat, mi dolor rhoncus lectus, non dignissim
        arcu tellus vel lacus. Maecenas efficitur odio at nisi ornare placerat.
        Pellentesque sollicitudin ante bibendum arcu porta, ut dapibus arcu
        tempor. Aenean ac pretium est, ac semper lectus. Curabitur eu placerat
        diam, eget malesuada sem. Integer libero nibh, vehicula eu posuere et,
        suscipit in sapien. Etiam tempor nulla ut ipsum tristique, a sagittis
        urna egestas. Quisque vel dolor vitae sapien fringilla hendrerit rutrum
        vel sapien. Nulla mauris arcu, maximus vel eros nec, volutpat dapibus
        neque. Cras mattis sapien vitae nibh pharetra, et pulvinar sapien
        interdum. Sed fermentum eu magna et commodo. Mauris laoreet massa vitae
        sem volutpat laoreet. Morbi et odio quis augue mollis bibendum.
      </p>
      <p>
        Ut venenatis tempus ipsum, quis interdum tortor elementum eget. Donec at
        ligula urna. Nunc varius purus eget semper rutrum. Curabitur vel nunc
        urna. Fusce lobortis consectetur vehicula. Suspendisse ac nisi nec nibh
        aliquam placerat. Integer id efficitur est. Sed nec eros sit amet nulla
        tempor malesuada venenatis non est. Integer et ante quis est rhoncus
        ullamcorper.
      </p>
      <p>
        Donec sit amet bibendum lorem, non laoreet ante. Aliquam ultricies nisl
        vitae nisi congue molestie a varius tortor. Mauris sit amet risus
        placerat, sagittis metus nec, rutrum quam. Ut euismod orci nec turpis
        fermentum accumsan. Nunc eget viverra sem, in dictum urna. Vestibulum
        eget rhoncus erat. Cras at justo ut eros consequat efficitur. Integer
        congue elit sit amet urna volutpat feugiat. Donec sit amet orci egestas,
        vestibulum arcu at, laoreet turpis.
      </p>
      <p>
        Pellentesque dapibus velit sed neque interdum, at maximus magna
        consectetur. Praesent venenatis, nibh a ullamcorper dictum, arcu neque
        malesuada nulla, sed semper arcu lorem sit amet dolor. Integer luctus
        sed diam non luctus. Proin nec tristique sapien, et pellentesque est. Ut
        mi tortor, varius nec lacus non, egestas molestie mauris. Donec a odio
        nec enim porta eleifend. Donec sit amet mi ultricies sapien mollis
        dignissim.
      </p>
    </>
  );
}
