import Link from "next/link";

import Live from "@/components/live/Live";
import Links from "@/components/links/Links";

import style from "./page.module.css";
import { Suspense } from "react";
import ListSection from "@/components/list/ListSection";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  return (
    <main>
      <header className={`header ${style.header}`}>
        <h1>
          <Link href={"/"}>Test site</Link>
        </h1>
        <ul id="links">
          <Links />
        </ul>
      </header>
      <div className="page-width">
        <Live />
        <p>
          Suspendisse ultricies neque nulla, eget ullamcorper ligula ornare sit
          amet. Pellentesque et velit in nunc posuere porttitor sit amet ut
          elit. Morbi dignissim eu tortor sed tempus. Nullam ultrices leo
          egestas vehicula aliquam. Phasellus rhoncus erat nisl, eget mollis
          purus pulvinar sed. Vestibulum ante ipsum primis in faucibus orci
          luctus et ultrices posuere cubilia curae; Ut vel tincidunt orci.
        </p>
        <p>
          Nulla ac eros sed orci interdum rutrum. Integer facilisis, nisi
          blandit rhoncus rhoncus, leo nisl molestie nibh, at fringilla magna
          enim sit amet lectus. Nullam elementum sit amet ipsum eu malesuada.
          Aliquam bibendum iaculis pulvinar. Praesent nunc magna, vestibulum vel
          massa nec, faucibus aliquet tellus. Quisque vulputate vestibulum
          tristique. Donec quis pretium turpis, id aliquet erat. Quisque
          tincidunt nisi scelerisque mauris rutrum, ac tempor augue luctus.
          Vivamus vulputate, lorem in euismod consequat, orci elit mattis mi, in
          feugiat magna massa vel magna.
        </p>
        <Suspense>
          <ListSection
            initialListSize={8}
            searchParams={searchParams}
            sticky={false}
          />
        </Suspense>
        <p>
          Quisque dignissim, purus sed cursus ultricies, diam ex blandit quam,
          quis viverra quam risus in urna. Proin pretium vitae libero a
          efficitur. Cras eu libero imperdiet, mollis sem sit amet, ornare
          ligula. Etiam fringilla ipsum in neque egestas lacinia. Cras rutrum,
          massa nec ullamcorper blandit, eros est congue erat, id aliquet lorem
          velit quis sem. Aliquam eget laoreet nunc. Pellentesque mattis ante
          tincidunt rhoncus laoreet. Lorem ipsum dolor sit amet, consectetur
          adipiscing elit. Mauris elementum volutpat justo, vitae euismod orci
          euismod at. Donec eget neque arcu. Integer gravida viverra bibendum.
          Mauris vehicula id risus sit amet pellentesque. Vivamus vitae rhoncus
          magna, nec pharetra ligula. Donec sed pretium sapien. Interdum et
          malesuada fames ac ante ipsum primis in faucibus. Nunc pharetra
          dapibus nibh eget efficitur.
        </p>
        <p>
          Curabitur hendrerit auctor eros, eu lacinia quam ornare eu. Mauris
          vulputate hendrerit faucibus. Duis eros est, dictum rutrum tortor sit
          amet, congue fringilla eros. Sed at enim vitae elit sagittis eleifend.
          Nullam mattis, eros a hendrerit pretium, neque ex elementum leo, non
          feugiat elit urna eget eros. Pellentesque faucibus ac nulla et
          imperdiet. Ut interdum sit amet purus ut commodo. Vivamus sagittis
          sollicitudin lorem, a vulputate metus consectetur id. Mauris dictum
          magna sed pulvinar egestas.
        </p>
        <p>
          Sed lobortis ultrices malesuada. Maecenas congue egestas neque quis
          tincidunt. Fusce tempor feugiat nisi vitae gravida. Sed blandit arcu
          diam, nec interdum diam sodales quis. Cras ultrices nunc in arcu
          venenatis convallis. Nullam lectus eros, maximus vel mauris dignissim,
          sagittis gravida ligula. Quisque facilisis lorem leo, at mattis metus
          vulputate quis.
        </p>
      </div>
    </main>
  );
}
